class TeaMachine {
  constructor(
    private name: string,
    private price: number,
  ) {}

  public brew(): string {
    return `${this.name} tea is ready`;
  }

  public getPrice(): number {
    return this.price;
  }
}

class MasalaTea extends TeaMachine {
  constructor(price: number) {
    super("Masala", price);
  }

  public brew(): string {
    return `${super.brew()} with spices`;
  }
}

interface Orderable {
  prepare(): string;
}

class ChaiService implements Orderable {
  prepare(): string {
    return "Preparing chai";
  }
}

const machine = new MasalaTea(20);
console.log(machine.brew());
console.log(machine.getPrice());

const service = new ChaiService();
console.log(service.prepare());
