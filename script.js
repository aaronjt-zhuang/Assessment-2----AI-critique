// 1. Find the parts of the page.
const addButtons = document.querySelectorAll(".add")
const orderList = document.querySelector("#order-list")
const totalText = document.querySelector("#total")
const clearButton = document.querySelector("#clear")

const form = document.querySelector("#order-form");

const message = document.querySelector("#message");

// 2. Variables that remember the order
let total = 0;
let itemCount = 0;

// 3. When any Add button is clicked, add that item to the order

addButtons.forEach(function (button) {

  button.addEventListener("click", function () {

    // a. read the name and the price from this button's data attributes
    //    (the price arrives as text: turn it into a number)
    const name = button.dataset.name;
    const price = Number(button.dataset.price);

    // b. if this is the first item, empty the list
    if (itemCount === 0) {
      orderList.textContent = "";
    }

    // c. make a new list item, put the name and price in it,
    //    and add it to the end of the list
    const li = document.createElement("li");
    li.textContent = name + "  ¥" + price;

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";          
    removeBtn.className = "remove";
    removeBtn.textContent = "Remove";
    removeBtn.setAttribute("aria-label", "Remove " + name);
    removeBtn.dataset.price = price;   

    li.appendChild(removeBtn);
    orderList.appendChild(li);

    // d. add the price to total, add 1 to itemCount,
    //    and show the new total on the page
    total = total + price;
    itemCount = itemCount + 1;
    totalText.textContent = "¥" + total;

  });

});

/*---ORIGINAL VERSION---
orderList.addEventListener("click", function (event) {
  if (event.target.classList.contains("remove")) {
    const removeBtn = event.target;
    const liToRemove = removeBtn.closest("li");
    const price = Number(removeBtn.dataset.price);

    liToRemove.remove();          

    total = total - price;       
    itemCount = itemCount - 1;
    totalText.textContent = "¥" + total;

    if (itemCount === 0) {
      orderList.textContent = "";
      const empty = document.createElement("li");
      empty.className = "empty";
      empty.textContent = "Nothing added yet";
      orderList.appendChild(empty);
    }
  }
});
*/
// Remove the clicked item and move keyboard focus to the next item.
orderList.addEventListener("click", function (event) {
  const removeBtn = event.target.closest(".remove");
  if (!removeBtn) {
    return;
  }

  const liToRemove = removeBtn.closest("li");
  const price = Number(removeBtn.dataset.price);
  const nextItem = liToRemove.nextElementSibling;
  const prevItem = liToRemove.previousElementSibling;
  const nextButton = nextItem ? nextItem.querySelector(".remove") : null;
  const prevButton = prevItem ? prevItem.querySelector(".remove") : null;

  liToRemove.remove();
  total = total - price;
  itemCount = itemCount - 1;
  totalText.textContent = "¥" + total;

  if (itemCount === 0) {
    /*---ORIGINAL VERSION---
    orderList.textContent = "";
    const empty = document.createElement("li");
    empty.className = "empty";
    empty.textContent = "Nothing added yet";
    orderList.appendChild(empty);
    */
    showEmptyOrder();

    clearButton.focus();
  } else if (nextButton) {
    nextButton.focus();
  } else if (prevButton) {
    prevButton.focus();
  }
});
// ADD NEW CODES : Show the empty order message again.
function showEmptyOrder() {
  orderList.textContent = "";
  const empty = document.createElement("li");
  empty.className = "empty";
  empty.textContent = "Nothing added yet";
  orderList.appendChild(empty);
}


// 4. Clear the order and start again.
function clearOrder() {
  total = 0;
  itemCount = 0;
  totalText.textContent = "¥" + 0;
  /*---ORIGINAL VERSION---
  orderList.textContent = "";
  const empty = document.createElement("li");
  empty.className = "empty";
  empty.textContent = "Nothing added yet";
  orderList.appendChild(empty);*/
  showEmptyOrder();  //aviod repeatting
}

clearButton.addEventListener("click", clearOrder);

// 5. When the form is submitted, check it and show a confirmation
form.addEventListener("submit", function (event) {
  event.preventDefault();   // stop the browser reloading the page

  // a. read the name (with spaces trimmed off) and the pick-up time
  const name = document.querySelector("#name").value.trim();
  const pickup = document.querySelector("#pickup").value;

  // b. check: no items in the order yet? show an error, then stop
  if (itemCount === 0) {
    showMessage("Please add at least one item first.", "error");
    return;
  }

  // c. check: name or pick-up time empty? show an error, then stop
  if (name === "" || pickup === "") {
    showMessage("Please enter your name and choose a time.", "error");
    return;
  }

  // d. check: name longer than 30 characters? show an error, then stop
  if (name.length > 30) {
    showMessage("Please use a name of 30 characters or fewer.", "error");
    return;
  }

  // e. all good: make an order number from 100 to 999,
  //    show a success message with the name, number and time,
  //    then clear the order and reset the form
  const orderNumber = Math.floor(Math.random() * 900) + 100;
  showMessage("Thanks " + name + "! Order #" + orderNumber +
              " will be ready at " + pickup + ".", "success");
  clearOrder();
  form.reset();
});


// 6.show a message
function showMessage(text, type) {
  message.textContent = text;
  message.className = "message " + type;
  message.hidden = false;
}
