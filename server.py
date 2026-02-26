from http.server import HTTPServer, SimpleHTTPRequestHandler
import mimetypes
mimetypes.add_type("application/javascript", ".js") 

class COEPHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cross-Origin-Opener-Policy", "same-origin")
        self.send_header("Cross-Origin-Embedder-Policy", "require-corp")
        super().end_headers()

httpd = HTTPServer(("localhost", 8000), COEPHandler)
httpd.serve_forever()