import { render } from "@testing-library/react-native"
import { ReactNode } from "react"

import { MyFooService } from "./foo/implementations/MyFooService/MyFooService"
import { YourBarService } from "./bar/implementations/YourBarService/YourBarService"
import { ServiceProvider, useServices } from "./ServiceContext"
import { Services } from "./Services"

// Test component that uses the useServices hook
function TestComponent({ onServices }: { onServices: (services: Services) => void }) {
  const services = useServices()
  onServices(services)
  return null
}

// Test component that tries to use useServices outside provider
function TestComponentOutsideProvider() {
  useServices()
  return null
}

describe("ServiceContext", () => {
  describe("ServiceProvider", () => {
    it("should provide services to children", () => {
      const mockFooService = new MyFooService()
      const mockBarService = new YourBarService()
      const services: Services = {
        foo: mockFooService,
        bar: mockBarService,
      }

      let receivedServices: Services | null = null
      const handleServices = (s: Services) => {
        receivedServices = s
      }

      render(
        <ServiceProvider services={services}>
          <TestComponent onServices={handleServices} />
        </ServiceProvider>,
      )

      expect(receivedServices).not.toBeNull()
      expect(receivedServices?.foo).toBe(mockFooService)
      expect(receivedServices?.bar).toBe(mockBarService)
    })

    it("should allow multiple children to access services", () => {
      const mockFooService = new MyFooService()
      const mockBarService = new YourBarService()
      const services: Services = {
        foo: mockFooService,
        bar: mockBarService,
      }

      let services1: Services | null = null
      let services2: Services | null = null

      render(
        <ServiceProvider services={services}>
          <TestComponent onServices={(s) => (services1 = s)} />
          <TestComponent onServices={(s) => (services2 = s)} />
        </ServiceProvider>,
      )

      expect(services1).not.toBeNull()
      expect(services2).not.toBeNull()
      expect(services1?.foo).toBe(mockFooService)
      expect(services2?.foo).toBe(mockFooService)
      expect(services1?.bar).toBe(mockBarService)
      expect(services2?.bar).toBe(mockBarService)
    })

    it("should provide the same service instances to all children", () => {
      const mockFooService = new MyFooService()
      const mockBarService = new YourBarService()
      const services: Services = {
        foo: mockFooService,
        bar: mockBarService,
      }

      let services1: Services | null = null
      let services2: Services | null = null

      render(
        <ServiceProvider services={services}>
          <TestComponent onServices={(s) => (services1 = s)} />
          <TestComponent onServices={(s) => (services2 = s)} />
        </ServiceProvider>,
      )

      expect(services1).toBe(services2)
    })
  })

  describe("useServices", () => {
    it("should return services when used within ServiceProvider", () => {
      const mockFooService = new MyFooService()
      const mockBarService = new YourBarService()
      const services: Services = {
        foo: mockFooService,
        bar: mockBarService,
      }

      let receivedServices: Services | null = null

      render(
        <ServiceProvider services={services}>
          <TestComponent onServices={(s) => (receivedServices = s)} />
        </ServiceProvider>,
      )

      expect(receivedServices).not.toBeNull()
      expect(receivedServices?.foo).toBeDefined()
      expect(receivedServices?.bar).toBeDefined()
    })

    it("should throw error when used outside ServiceProvider", () => {
      // Suppress console.error for this test
      const consoleSpy = jest.spyOn(console, "error").mockImplementation()

      expect(() => {
        render(<TestComponentOutsideProvider />)
      }).toThrow("useServices must be used within ServiceProvider")

      consoleSpy.mockRestore()
    })

    it("should allow services to be used after retrieval", () => {
      const mockFooService = new MyFooService()
      const mockBarService = new YourBarService()
      const services: Services = {
        foo: mockFooService,
        bar: mockBarService,
      }

      const fooSpeakSpy = jest.spyOn(mockFooService, "speak")
      const barSpeakSpy = jest.spyOn(mockBarService, "speak")

      function TestComponentWithServiceUsage() {
        const { foo, bar } = useServices()
        foo.speak()
        bar.speak()
        return null
      }

      render(
        <ServiceProvider services={services}>
          <TestComponentWithServiceUsage />
        </ServiceProvider>,
      )

      expect(fooSpeakSpy).toHaveBeenCalledTimes(1)
      expect(barSpeakSpy).toHaveBeenCalledTimes(1)
    })
  })

  describe("Dependency Injection", () => {
    it("should allow injecting different service implementations", () => {
      // Create mock implementations
      const mockFooService = {
        speak: jest.fn(),
      }
      const mockBarService = {
        speak: jest.fn(),
      }

      const services: Services = {
        foo: mockFooService as any,
        bar: mockBarService as any,
      }

      function TestComponentWithMocks() {
        const { foo, bar } = useServices()
        foo.speak()
        bar.speak()
        return null
      }

      render(
        <ServiceProvider services={services}>
          <TestComponentWithMocks />
        </ServiceProvider>,
      )

      expect(mockFooService.speak).toHaveBeenCalledTimes(1)
      expect(mockBarService.speak).toHaveBeenCalledTimes(1)
    })

    it("should support service replacement", () => {
      const firstFooService = new MyFooService()
      const firstBarService = new YourBarService()
      const firstServices: Services = {
        foo: firstFooService,
        bar: firstBarService,
      }

      let firstReceivedServices: Services | null = null

      const { rerender } = render(
        <ServiceProvider services={firstServices}>
          <TestComponent onServices={(s) => (firstReceivedServices = s)} />
        </ServiceProvider>,
      )

      expect(firstReceivedServices?.foo).toBe(firstFooService)

      // Replace with new services
      const secondFooService = new MyFooService()
      const secondBarService = new YourBarService()
      const secondServices: Services = {
        foo: secondFooService,
        bar: secondBarService,
      }

      let secondReceivedServices: Services | null = null

      rerender(
        <ServiceProvider services={secondServices}>
          <TestComponent onServices={(s) => (secondReceivedServices = s)} />
        </ServiceProvider>,
      )

      expect(secondReceivedServices?.foo).toBe(secondFooService)
      expect(secondReceivedServices?.foo).not.toBe(firstFooService)
    })
  })
})

