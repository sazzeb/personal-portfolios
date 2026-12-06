from datetime import datetime, timezone
from io import BytesIO
from types import SimpleNamespace
from unittest import TestCase
from unittest.mock import patch
from uuid import uuid4
import json

from server.auth_http import handle_private_api
from server.models import ContactError
from server.traffic import save_event


class TrafficTests(TestCase):
    def setUp(self):
        self.event = dict(id=str(uuid4()), visit_id=str(uuid4()), path="/cv", method="GET",
                          kind="page", created_at=datetime.now(timezone.utc).isoformat())

    @patch("server.traffic.connect")
    def test_private_writer_requires_api_key_and_handles_missing_geo(self, connect):
        body = json.dumps(self.event).encode()
        environ = {"PATH_INFO": "/api/traffic", "REQUEST_METHOD": "POST",
                   "CONTENT_TYPE": "application/json", "CONTENT_LENGTH": str(len(body)),
                   "wsgi.input": BytesIO(body)}
        settings = SimpleNamespace(database_url="unused", api_key="server-only")
        with self.assertRaises(ContactError) as error:
            handle_private_api(environ, settings)
        self.assertEqual(error.exception.status, 401)
        connect.assert_not_called()
        environ["HTTP_X_CONTACT_API_KEY"] = settings.api_key
        self.assertTrue(handle_private_api(environ, settings)["success"])
        sql, values = connect.return_value.__enter__.return_value.execute.call_args_list[0].args
        self.assertIn("ON CONFLICT", sql)
        self.assertEqual(values[-5:], (None,) * 5)

    @patch("server.traffic.connect")
    def test_bad_coordinates_and_sensitive_url_components_are_rejected(self, connect):
        for invalid in (dict(latitude=91), dict(longitude=-200), dict(path="/login?token=secret")):
            with self.assertRaises(ContactError):
                save_event("unused", {**self.event, **invalid})
        connect.assert_not_called()
