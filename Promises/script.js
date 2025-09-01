function saveToDB(Data) {
  let internetSpeed = Math.floor(Math.random() * 10 + 1);
  return new Promise((resolve, reject) => {
    if (internetSpeed > 5) {
      resolve("Saved to DB");
    } else {
      reject("Failed to save to DB");
    }
  });
}

saveToDB()
  .then(() => {
    console.log("Data 1: Saved to DB");
    return saveToDB();
  })
  .then(() => {
    console.log("Data 2: Saved to DB");
  })
  .catch(() => {
    console.log("Failed to save to DB");
  });
