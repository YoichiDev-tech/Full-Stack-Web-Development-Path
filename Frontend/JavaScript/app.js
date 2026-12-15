// who pays
// a simple code that allows a random person from a list to be selected to pay for something
// something that could and would help me in some moments with friends

const names = ['Alice', 'Bob', 'Charlie', 'David', 'Eve', 'Me'];

function whoPays(names) {
    const people = names.length;
    const randomIndex = Math.floor(Math.random() * people);
    const selectedPerson = names[randomIndex];

    return selectedPerson + " is going to pay!";
}