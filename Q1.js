const sentenceInput = document.getElementById("sentence");
const sentCountInput = document.getElementById("sent-count");
const executeBtn = document.getElementById("Execute");
const wordsDiv = document.getElementById("words");
const countDiv = document.getElementById("count");


// adding an even listener to the button

executeBtn.addEventListener("click", function() {

//  Get sentence value
    let sentence = sentenceInput.value;    

//  Split into words by spaces

    let words = sentence.trim().split(" ");

// Count the words

    let wordCount = words.length;

// Display count

    sentCountInput.value = wordCount;
    countDiv.textContent = "Word Count: " + wordCount;

    // Step 8: Display words 
    wordsDiv.innerHTML = ""; // clear previous output
    words.forEach(function(word) {
       wordsDiv.innerHTML += "<u>" + word + "</u> ";
     });
     
  });



