let input = document.getElementById('display');
let buttons = Array.from(document.querySelectorAll('button'));

let string = '';

Array.from(buttons).forEach((button) => {
  button.addEventListener('click', (e) => {
    if (e.target.innerHTML == '=') {
      input.value = eval(string);
    } else if (e.target.innerHTML == 'AC') {
      string = '';
      input.value = string;
    } else if (e.target.innerHTML == 'DEl') {
      string = string.slice(0, -1);
      input.value = string;
    } else {
      string += e.target.innerHTML;
      input.value = string;
    }
  });
});