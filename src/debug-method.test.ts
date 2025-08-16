import { debugMethod } from './debug-method';

describe('debugMethod Decorator', () => {
  class TestClass {
    @debugMethod()
    simpleMethod(text: string): string {
      return `Hello ${text}`;
    }

    @debugMethod({
      name: 'Custom Name',
      logParams: true,
      logReturn: true,
      logExecutionTime: true
    })
    methodWithOptions(param: number): number {
      return param * 2;
    }

    @debugMethod({
      logIntermediateValues: true
    })
    methodWithLogs(param: string): string {
      console.log('Step 1:', param);
      console.log('Step 2:', param.toUpperCase());
      return param.repeat(2);
    }

    @debugMethod({
      logErrors: true
    })
    methodThatThrows(): never {
      throw new Error('Test error');
    }

    @debugMethod({
      logParams: false,
      logReturn: false
    })
    methodWithDisabledLogs(param: any): any {
      return { received: param };
    }
  }

  it('should execute method with default options', async () => {
    const instance = new TestClass();
    const result = await instance.simpleMethod('World');
    
    expect(result).toBe('Hello World');
  });

  it('should execute method with custom name', async () => {
    const instance = new TestClass();
    const result = await instance.methodWithOptions(5);
    
    expect(result).toBe(10);
  });

  it('should execute method with parameters logging', async () => {
    const instance = new TestClass();
    const result = await instance.methodWithOptions(10);
    
    expect(result).toBe(20);
  });

  it('should execute method with execution time logging', async () => {
    const instance = new TestClass();
    const result = await instance.methodWithOptions(3);
    
    expect(result).toBe(6);
  });

  it('should execute method with intermediate logging', async () => {
    const instance = new TestClass();
    const result = await instance.methodWithLogs('test');
    
    expect(result).toBe('testtest');
  });

  it('should handle errors correctly', async () => {
    const instance = new TestClass();
    
    try {
      await instance.methodThatThrows();
      fail('Should have thrown an error');
    } catch (error) {
      expect(error).toBeInstanceOf(Error);
      expect((error as Error).message).toBe('Test error');
    }
  });

  it('should respect disabled logging options', async () => {
    const instance = new TestClass();
    const result = await instance.methodWithDisabledLogs('test');
    
    expect(result).toEqual({ received: 'test' });
  });

  it('should handle async methods correctly', async () => {
    class AsyncTestClass {
      @debugMethod()
      async asyncMethod(delay: number): Promise<string> {
        await new Promise(resolve => setTimeout(resolve, delay));
        return 'async result';
      }
    }

    const instance = new AsyncTestClass();
    const result = await instance.asyncMethod(10);
    
    expect(result).toBe('async result');
  });

  it('should handle methods with no parameters', async () => {
    class NoParamsClass {
      @debugMethod()
      noParamsMethod(): string {
        return 'no params';
      }
    }

    const instance = new NoParamsClass();
    const result = await instance.noParamsMethod();
    
    expect(result).toBe('no params');
  });

  it('should handle methods with complex parameters', async () => {
    class ComplexParamsClass {
      @debugMethod({ logParams: true })
      complexMethod(obj: any, arr: any[], str: string): string {
        return `${obj.name}-${arr.length}-${str}`;
      }
    }

    const instance = new ComplexParamsClass();
    const result = await instance.complexMethod(
      { name: 'test' },
      [1, 2, 3],
      'hello'
    );
    
    expect(result).toBe('test-3-hello');
  });
});
