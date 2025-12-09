let container = document.querySelector( '#cardsContainer')
let form = document.querySelector( '#post')

function createCard( post ){      // inputtagy maalymat tushchu funksia
    let card = document.createElement( 'div' )
    card.className = 'card'
    card.innerHTML = `
    <h3> ${ post.title }  </h3>
    <p> ${ post.body } </p>
    <button class="deleteBtn"> delete </button>
    `
    function deleteData(){     // backenddegi malymatty ochuruu
        fetch( `https://jsonplaceholder.typicode.com/posts/${ post.id }`,{
            method: 'DELETE',
        } )
        .then( () => {
           card.remove() 
        } )
        .catch( ( error ) =>  console.log( error )  )
    }
    card.querySelector( '.deleteBtn' ).addEventListener( 'click', deleteData )
    container.append( card )
}

// GET ZAPROS
fetch( 'https://jsonplaceholder.typicode.com/posts?_limit=3' )
.then( (res) => res.json() )     // text()
.then( (posts) => posts.forEach( createCard ) )
.catch( ( error ) => console.log( error ) )

// POST ZAPROS
form.addEventListener( 'submit', ( e ) => {
    e.preventDefault( )
    let title = document.querySelector( '#title').value 
    let body = document.querySelector( '#body').value
    fetch( 'https://jsonplaceholder.typicode.com/posts' , {
        method: 'POST',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify( { title, body, userId: 1 } )
    })
    .then( ( res ) => res.json() )
    .then( ( post ) => {
        createCard( post )
        form.reset()
    } )
    .catch( ( error ) => console.log( error ) )
})
