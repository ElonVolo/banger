// Note, this is an example of a service implementation.
// It is not used in the app, but is used to demonstrate the service dependency injection pattern.

import { IFooService } from "../../IFooService"

export class MyFooService implements IFooService {
  speak(): void {
    console.log("I pity the foo!")
  }
}
