function compare() {
  var traffic = document.getElementById("traffic").value;
  var budget = document.getElementById("budget").value;
  var result = "";

  if (traffic === "low" && budget === "low") {
    result = "AWS Lambda is better. It is cheaper and requires no server management.";
  } else if (traffic === "high" && budget === "high") {
    result = "Amazon EC2 is better. It offers full control and handles heavy traffic well.";
  } else {
    result = "Trade-off: Lambda is easy and cheap but limited. EC2 gives control but needs maintenance.";
  }

  document.getElementById("result").innerText = result;
}
