let reviews = [
  { name: "Alex", product: "Prada Bag", rating: 5, comment: "The Prada Galleria Bag is very aesthetic " },
  { name: "Maxine", product: "Gucci Bag", rating: 4, comment: "Marmont Bag is a modern twist especially with GG bold emblem  " },
  { name: "Alexis", product: "Louis Vuitton Bag", rating: 3, comment: "I like the iconic monogram pattern" },
  { name: "Meg", product: "Hermes Bag", rating: 5, comment: "Kelly bag is very elegant piece with vintage charm" },
  { name: "Zoe", product: "Chanel Bag", rating: 4, comment: "Gabrielle bag is luxurious that I can pair with different OOTD" }
];

function getAverageRating(product) {
  let total = 0;
  let count = 0;
  for (let i = 0; i < reviews.length; i++) {
    if (reviews[i].product === product) {
      total += reviews[i].rating;
      count++;
    }
  }

  if (count === 0) return 0;
  return total / count;
}

function filterReviews(minRating) {
  let result = [];
  for (let i = 0; i < reviews.length; i++) {
    if (reviews[i].rating > minRating) {
      result.push(reviews[i]);
    }
  }
  return result;
}

function bestProduct() {
  let products = {};
  
  for (let i = 0; i < reviews.length; i++) {
    let p = reviews[i].product;
    if (!products[p]) {
      products[p] = [];
    }
    products[p].push(reviews[i].rating);
  }

  let best = null;
  let bestAvg = 0;
  for (let p in products) {
    let sum = 0;
    for (let i = 0; i < products[p].length; i++) {
      sum += products[p][i];
    }
    let avg = sum / products[p].length;
    if (avg > bestAvg) {
      bestAvg = avg;
      best = p;
    }
  }

  return best;
}

function groupReviews() {
  let groups = {};
  for (let i = 0; i < reviews.length; i++) {
    let p = reviews[i].product;
    if (!groups[p]) {
      groups[p] = [];
    }
    groups[p].push(reviews[i]);
  }
  return groups;
}

function fetchReviews(callback) {
  setTimeout(function() {
    callback(reviews);
  }, 1000); 
}
console.log("Branded Bag average rating:", getAverageRating("Bag"));
console.log("Reviews above 3 stars:", filterReviews(3));
console.log("Best product:", bestProduct());
console.log("Grouped reviews:", groupReviews());

fetchReviews(function(data) {
  console.log("Fetched reviews:", data);
});

