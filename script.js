let selectedItem = "";

function selectFood(foodName) {
  selectedItem = foodName;
  document.getElementById("selectedFood").innerText =
    "🍽 Selected Food: " + foodName;
}

function orderNow() {
  if (selectedItem === "") {
    alert("❌ Please select a food item first!");
  } else {
    alert(
      "✅ Order Confirmed!\n\nSelected Food: " +
      selectedItem +
      "\n\nThank you for ordering from Foodie Hub!"
    );
  }
}

function submitForm() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let message = document.getElementById("message");

  if (name === "" || email === "") {
    message.style.color = "red";
    message.innerText = "Please fill all fields";
  } else {
    message.style.color = "green";
    message.innerText = "Thank you! We will contact you soon.";
  }
}
