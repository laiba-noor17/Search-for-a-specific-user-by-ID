const Transactions = [
  { id: 1, name: "Raima", transactions: [100, 200, 50] },
  { id: 2, name: "Ali", transactions: [500, 100] },
  { id: 3, name: "Hina", transactions: [] },
  { id: 4, name: "Mujtaba Alam", transactions: [2000, 1500, 800] }
];

function ById(id, callback) {
  const user = Transactions.find(u => u.id === id);
  if (!user) {
    callback(`User with ID ${id} not found `, null);
  } else {
    callback(null, user);
  }
}
function History(user, callback) {
  if (!user.transactions === 0) {
    callback(`${user.name} has no transaction history `, null);
  } else {
    callback(null, user.transactions);
  }
}
function Total(transactions, callback) {
  const total = transactions.reduce((sum, amount) => sum + amount, 0);
  callback(null, total);
}
ById(2, (err, user) => {
  if (err) {
    console.log(err);
  } else {
    console.log(`User Found: ${user.name}`);

    History (user, (err, transactions) => {
      if (err) {
        console.log(err);
      } else {
        console.log(`Transactions: ${transactions.join(", ")}`);

        Total(transactions, (err, total) => {
          if (err) {
            console.log(err);
          } else {
            console.log(`Total Transaction Amount: ${total} `);
          }
        });
      }
    });
  }
});
