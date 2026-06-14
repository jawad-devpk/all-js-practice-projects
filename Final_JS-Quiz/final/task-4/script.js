async function fetchPosts() {
    try {
        const response = await fetch('http://jsonplaceholder.typicode.com/posts')
        if (!response) {
            console.log("Error - API failed");
            return;
        }

        const posts = await response.json();
        posts.slice(0, 10).forEach(post => {
            console.log(post.title);
        })
    } catch (error) {
        console.log("Network error ..................>")
    }
}
fetchPosts();

async function getPostById(id) {
    try {
        const post1 = await fetch(`http://jsonplaceholder.typicode.com/posts/${id}`)

        if (!post1) {
            console.log("Error - id 1 api failed");
            return;
        }

        const post = await post1.json();
        return post;

    } catch (err) {
        console.log("error ......................>")
    }
}

getPostById(5).then((post => console.log(post)))

