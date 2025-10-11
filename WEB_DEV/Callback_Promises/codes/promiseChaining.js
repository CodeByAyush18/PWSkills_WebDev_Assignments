// Assignment 6: fetchUserDataAndPosts with Promise Chaining
async function fetchUserDataAndPosts(userId) {
    const userUrl = `https://jsonplaceholder.typicode.com/users/${userId}`; // API for user details [cite: 28]
    const postsUrl = `https://jsonplaceholder.typicode.com/posts?userId=${userId}`; // API for posts [cite: 29]
    
    // First, fetch user details
    return fetch(userUrl)
        .then(response => {
            if (!response.ok) throw new Error(`User fetch failed: ${response.status}`);
            return response.json();
        })
        .then(userDetails => {
            // Second, fetch posts using the userId (Promise chaining)
            return fetch(postsUrl)
                .then(response => {
                    if (!response.ok) throw new Error(`Posts fetch failed: ${response.status}`);
                    return response.json();
                })
                .then(userPosts => {
                    // Combine and return the final object [cite: 26]
                    return { user: userDetails, posts: userPosts };
                });
        });
}

const userIdToFetch = 1;
console.log(`Assignment 6: Fetching user ${userIdToFetch} and their posts...`);

fetchUserDataAndPosts(userIdToFetch)
    .then(result => {
        console.log(`Assignment 6 Result (Promise Chaining for User ${userIdToFetch}):`);
        console.log("User Name:", result.user.name);
        console.log("Total Posts:", result.posts.length);
        // console.log("Full Result:", result); // Uncomment to see the full data
    })
    .catch(error => {
        console.error("Assignment 6 Error:", error.message);
    });