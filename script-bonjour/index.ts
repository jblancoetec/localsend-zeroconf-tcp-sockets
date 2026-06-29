console.log("Hello via Bun!");
import Bonjour from "bonjour-service";
// or import { Bonjour } from 'bonjour-service'

const instance = new Bonjour();

// advertise an HTTP server on port 3000
instance.publish({ name: "My Web Server", type: "http", port: 3000 });

// browse for all http services
instance.find({ type: "http" }, function (service) {
  console.log("Found an HTTP server:", service);
});

setTimeout(() => {
  instance.unpublishAll();
  instance.destroy();
}, 5000);
