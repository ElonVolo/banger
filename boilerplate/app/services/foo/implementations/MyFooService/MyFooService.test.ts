import { MyFooService } from "./MyFooService"

describe("MyFooService", () => {
  let service: MyFooService
  let consoleSpy: jest.SpyInstance

  beforeEach(() => {
    service = new MyFooService()
    consoleSpy = jest.spyOn(console, "log").mockImplementation()
  })

  afterEach(() => {
    consoleSpy.mockRestore()
  })

  it("should implement IFooService interface", () => {
    expect(service).toHaveProperty("speak")
    expect(typeof service.speak).toBe("function")
  })

  it("should call console.log with correct message when speak is called", () => {
    service.speak()
    expect(consoleSpy).toHaveBeenCalledWith("I pity the foo!")
    expect(consoleSpy).toHaveBeenCalledTimes(1)
  })

  it("should be callable multiple times", () => {
    service.speak()
    service.speak()
    service.speak()
    expect(consoleSpy).toHaveBeenCalledTimes(3)
    expect(consoleSpy).toHaveBeenNthCalledWith(1, "I pity the foo!")
    expect(consoleSpy).toHaveBeenNthCalledWith(2, "I pity the foo!")
    expect(consoleSpy).toHaveBeenNthCalledWith(3, "I pity the foo!")
  })
})

