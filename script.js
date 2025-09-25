const textInput = document.getElementById('text-input');
const checkBtn = document.getElementById('check-btn');
const result = document.getElementById('result'); 

textInput.value = '';

checkBtn.addEventListener('click', () => {
    const text = textInput.value;
    if (text === '') {
        alert("Please input a value");
        return;
    }
    if (isPalindrome(text)) {
        result.textContent = `${text} is a Palindrome.`;
    } else {
        result.textContent = `${text} is not a Palindrome.`;
    }
});

function isPalindrome(text) {
    const cleanText = text.toLowerCase().replace(/[^a-z0-9]/g, '');
    const newText =  cleanText.split('').reverse().join('');
    if(cleanText === newText){
        return true;
    }else{
        return false;
    }
}