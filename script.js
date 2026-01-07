function showModal(destination){
    console.log('Opening Modal Destination')

    const modal = document.getElementById('modal')
    const modalTitle = document.getElementById('modalTitle')
    const modalDescription = document.getElementById('modalDescription')

    const destinations = {
        'Dubai' : {
            title: 'Dubai - The City of Dreams',
            description: 'Enjoy towering skyscrapers like Burj Khalifa, golden beaches, and world-class shopping malls. Experience both water sports and desert adventures in a single day!'
        },
        'Abu Dhabi' : {
            title  : 'Abu Dhabi - The Cultural Capital',
            description : 'Discover unique landmarks such as the Sheikh Zayed Grand Mosque, world-famous museums, and stunning islands. A one-of-a-kind experience blending art, culture, and nature.'
        },
        'Riyadh' : {
            title : 'Riyadh - The Heart of the Kingdom',
            description : 'Explore fascinating museums, global events, and vibrant modern life. From Al Faisaliah Tower to historic museums — everything awaits you'
        }
    }

    const data = destinations[destination]
    if(data) {
        modalTitle.textContent = data.title
        modalDescription.textContent = data.description
        modal.style.display = "block"
    }
}

function closeModal() {
    console.log('Closing Modal');
    const modal = document.getElementById('modal');
    modal.style.display = "none"
}