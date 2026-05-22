// Note, this is an example of a service implementation.
// It is not used in the app, but is used to demonstrate the service dependency injection pattern.

import { IBarService } from "../../IBarService"

export class YourBarService implements IBarService {
  speak(): void {
    console.log("I pity the foo who bar baz!")
  }
}
