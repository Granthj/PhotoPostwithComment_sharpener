const API = 'http://localhost:3000';

async function createPost() {
  const photoLink = document.getElementById('photoLink').value;
  const description = document.getElementById('description').value;
  
  await axios.post(`${API}/posts`, { photoLink, description });

  document.getElementById('photoLink').value = '';
  document.getElementById('description').value = '';
  await loadPosts(); 
}

async function loadPosts() {

  const commentRes = await axios.get(`${API}/comments`);

  const comments = commentRes.data;
  console.log(comments,'data')


  const divPosts = document.getElementById('posts');
  divPosts.innerHTML = '';
  comments.forEach(post => {

    const img = document.createElement('img');
    img.src = post.photoLink
    const description = document.createElement('p');
    description.textContent = post.description;
    const commentTexth3 = document.createElement('h3');
    commentTexth3.textContent = post.Comment?post.Comment.comment:'';

    // const buttonComment = document.createElement('button');
    // buttonComment.textContent = 'Add Comment';
     const form = document.createElement('form');
    const input = document.createElement('input');
    const button = document.createElement('button');

    input.type = 'text';
    button.textContent = 'Submit';
    button.type = 'submit';

    form.appendChild(input);
    form.appendChild(button);

    // submit event
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const comment = input.value;

      try {
        await axios.post(`${API}/comments`, {
          comment,
          postId: post.id
        });

        input.value = '';
        loadPosts();
      } catch (err) {
        console.error(err);
      }
    });

    // divPosts.appendChild(img);
    // divPosts.appendChild(description);
    // divPosts.appendChild(commentTexth3);
    
    divPosts.appendChild(img);
    divPosts.appendChild(description);
    divPosts.appendChild(commentTexth3);
    divPosts.appendChild(form);
    // divPosts.appendChild(buttonComment);
    // buttonComment.addEventListener('click',async()=>{

    //     await postComment(post.id)
    // })
});
}


// async function postComment(postId) {
//   console.log('im in comment post')
//   const form = document.createElement('form');
//   const input = document.createElement('input');
//   const button = document.createElement('button');

//   input.type = 'text';
//   button.textContent = 'Submit';
//   button.type = 'submit';

//   form.appendChild(input);
//   form.appendChild(button);

//   // append form to DOM (otherwise user can't see it)
//   document.body.appendChild(form);

//   form.addEventListener('submit', async (e) => {
//     e.preventDefault();

//     const comment = input.value;

//     try {
//       await axios.post('http://localhost:3000/comment', {
//         comment,
//         postId
//       });

//       console.log('Comment posted');

//       loadPosts(); // refresh posts

//       form.remove(); // optional: remove form after submit
//     } catch (err) {
//       console.error(err);
//     }
//   });
// }

loadPosts();