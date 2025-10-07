interface IsPerson {
    name: string;
    age: number;
    greet(a: string): void;
    spend (amount: number): number;
}

const me: IsPerson = {
// object that implements the interface
    name: "Debby",
    age: 30,
    greet(text: string) {
        console.log(text);
    },
    spend(amount: number): number {
        console.log("I spent", amount);
        return amount;
    }
};
// allows us to define the structure of an object
const speakPerson = (person: IsPerson) => {
    console.log("Hello", person.name);
}
speakPerson(me);
 console.log(me);