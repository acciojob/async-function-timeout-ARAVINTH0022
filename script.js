function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

document.getElementById('btn').addEventListener('click', async (event) => {
  event.preventDefault();

  const textInput = document.getElementById('text').value;
  const delayInput = Number(document.getElementById('delay').value);
  const outputDiv = document.getElementById('output');

  outputDiv.innerText = '';

  await wait(delayInput);

  outputDiv.innerText = textInput;
});