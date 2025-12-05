import { IBarService } from "./bar/IBarService"
import { IFooService } from "./foo/IFooService"

export interface Services {
  // Note, this is an example of a service interface.
  foo: IFooService
  bar: IBarService
}
