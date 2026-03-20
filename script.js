


const subjectInput = document.getElementById('subjectInput');
const searchBtn = document.getElementById('searchBtn');
const results = document.getElementById('results');

searchBtn.addEventListener('click', () => {
    const subject = subjectInput.value.trim();

    if (subject === '') {
        alert('Please enter a subject.');
        return;
    }

    results.innerHTML = '<li>Loading resources...</li>';

    fetch(`https://openlibrary.org/search.json?q=${subject}`)
    .then(response => response.json())
    .then(data => {
        results.innerHTML = '';

        const books = data.docs.slice(0,5);

        books.forEach(book => {
            const li = document.createElement('li');

           li.innerHTML = 
           `<strong>${book.title}</strong> <br>
            Aurthor: ${book.author_name ? book.author_name[0] : 'Unknown'}`;

           results.appendChild(li);
        });
    })

});