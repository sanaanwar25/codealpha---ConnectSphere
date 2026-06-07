/* ================= LOGIN CHECK ================= */

const user = JSON.parse(localStorage.getItem("user"));

if (!user) {
    window.location.href = "login.html";
}

/* ================= TIME AGO ================= */

function timeAgo(date) {

    if (!date) return "";

    const now = new Date();
    const old = new Date(date);

    const seconds = Math.floor((now - old) / 1000);

    if (seconds < 60) {
        return `${seconds}s ago`;
    }

    if (seconds < 3600) {
        return `${Math.floor(seconds / 60)}m ago`;
    }

    if (seconds < 86400) {
        return `${Math.floor(seconds / 3600)}h ago`;
    }

    return `${Math.floor(seconds / 86400)}d ago`;
}

/* ================= PROFILE ================= */

document.getElementById("profileName").innerText =
    user.username || "User";

document.getElementById("profileBio").innerText =
    user.bio || "Welcome to ConnectSphere 🚀";

document.getElementById("profileLocation").innerText =
    user.location || "India";

document.getElementById("profileWebsite").innerText =
    user.website || "connectsphere.com";

document.getElementById("profileProfession").innerText =
    user.profession || "Full Stack Developer";

document.getElementById("profileUsername").innerText =
    "@" + user.username.toLowerCase();

document.getElementById("profilePic").src =
    user.profilePic ||
    "https://cdn-icons-png.flaticon.com/512/149/149071.png";

/* ================= COUNTS ================= */

function updateCounts(postCount = 0) {

    document.getElementById("followersCount").innerText =
        user.followers?.length || 0;

    document.getElementById("followingCount").innerText =
        user.following?.length || 0;

    document.getElementById("postsCount").innerText =
        postCount;
}

/* ================= LOGOUT ================= */

document.querySelector(".logout-btn").onclick = () => {

    localStorage.removeItem("user");

    window.location.href = "login.html";
};

/* ================= CREATE POST ================= */

document.getElementById("postBtn").onclick =
async () => {

    const content =
        document.getElementById("postContent").value.trim();

    const files =
        document.getElementById("postImage").files;

    let images = [];

    try {

        for (let file of files) {

            const reader = new FileReader();

            const img = await new Promise(resolve => {

                reader.onload = () =>
                    resolve(reader.result);

                reader.readAsDataURL(file);

            });

            images.push(img);
        }

        await fetch(
            "http://localhost:5000/api/posts/create",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    userId: user._id,
                    content,
                    images
                })
            }
        );

        document.getElementById("postContent").value = "";

        document.getElementById("postImage").value = "";

        loadPosts();

    } catch (err) {

        console.log(err);
    }
};

/* ================= LOAD POSTS ================= */

async function loadPosts() {

    try {

        const res =
            await fetch(
                "http://localhost:5000/api/posts"
            );

        const posts = await res.json();

        const container =
            document.getElementById("postsContainer");

        container.innerHTML = "";

        const myPosts =
            posts.filter(
                p => p.user?._id === user._id
            );
            allLikedPosts =
    posts.filter(
        p => p.likes?.includes(user._id)
    );
       const likedPosts =
    posts.filter(
        p => p.likes?.includes(user._id)
    );

const likedContainer =
    document.getElementById("likedPostsGrid");

if(likedContainer){

    likedContainer.innerHTML = "";

    likedPosts.forEach(post => {

        likedContainer.innerHTML += `

           <div class="liked-card"
onclick='openLikedPost(${JSON.stringify(post)})'>

                ${
                    post.images?.length
                    ?
                    `<img src="${post.images[0]}">`
                    :
                    ""
                }

                <p>
                    ${post.content?.slice(0,50) || ""}
                </p>

            </div>

        `;
    });
}
        updateCounts(myPosts.length);

        posts.reverse().forEach(post => {

            const isLiked =
                post.likes?.includes(user._id);

            let imageHTML = "";

            if (post.images && post.images.length > 0) {

                imageHTML = `

                    <div class="post-images">

                        ${post.images.map(img => `

                            <img
                                src="${img}"
                                class="post-image-full"
                                loading="lazy"
                            >

                        `).join("")}

                    </div>

                `;
            }

            const div = document.createElement("div");

            div.className = "post-card";

            div.innerHTML = `

                <div class="post-top">

                    <div class="post-user">

                        <img
                            src="${
                                post.user?.profilePic ||
                                'https://cdn-icons-png.flaticon.com/512/149/149071.png'
                            }"
                            class="post-user-img"
                        >

                        <div>

                            <h4 class="post-username">
                                ${post.user?.username || "User"}
                            </h4>

                            <span class="post-time">
                                ${timeAgo(post.createdAt)}
                            </span>

                        </div>

                    </div>

                </div>

                <p class="post-text">
                    ${post.content || ""}
                </p>

                ${imageHTML}

                <div class="post-actions">

                    <button
                        class="${
                            isLiked
                            ? "liked-btn"
                            : "action-btn"
                        }"
                        onclick="likePost('${post._id}')"
                    >
                        ❤️ ${post.likes?.length || 0}
                    </button>

                    <button
                        class="action-btn"
                        onclick="toggleComments('${post._id}')"
                    >
                        💬 ${post.comments?.length || 0}
                    </button>

                </div>

                <div
                    id="comments-${post._id}"
                    class="comments hidden"
                >

                    ${(post.comments || []).map(c => `

                        <div class="single-comment">

                            <div class="comment-main">

                                <img
                                    src="${
                                        c.user?.profilePic ||
                                        'https://cdn-icons-png.flaticon.com/512/149/149071.png'
                                    }"
                                    class="comment-img"
                                >

                                <div class="comment-right">

                                    <div class="comment-bubble">

                                        <div class="comment-header">

                                            <span class="comment-name">
                                                ${c.user?.username || "User"}
                                            </span>

                                            <span class="comment-time">
                                                ${timeAgo(c.createdAt)}
                                            </span>

                                        </div>

                                        <div class="comment-text">
                                            ${c.text}
                                        </div>

                                    </div>

                                    <button
                                        class="reply-btn"
                                        onclick="toggleReplyBox('${c._id}')"
                                    >
                                        Reply
                                    </button>

                                    <div
                                        id="replyBox-${c._id}"
                                        class="reply-input-box hidden"
                                    >

                                        <input
                                            id="reply-${c._id}"
                                            placeholder="Write a reply..."
                                        >

                                        <button
                                            onclick="sendReply('${post._id}','${c._id}')"
                                        >
                                            Send
                                        </button>

                                    </div>

                                    <div class="replies-wrapper">

                                        ${(c.replies || []).map(r => `

                                            <div class="reply-card">

                                                <img
                                                    src="${
                                                        r.user?.profilePic ||
                                                        'https://cdn-icons-png.flaticon.com/512/149/149071.png'
                                                    }"
                                                    class="reply-img"
                                                >

                                                <div class="reply-content">

                                                    <div class="reply-header">

                                                        <span class="reply-username">
                                                            ${r.user?.username || "User"}
                                                        </span>

                                                        <span class="reply-time">
                                                            ${timeAgo(r.createdAt)}
                                                        </span>

                                                    </div>

                                                    <div class="reply-message">
                                                        ${r.text}
                                                    </div>

                                                </div>

                                            </div>

                                        `).join("")}

                                    </div>

                                </div>

                            </div>

                        </div>

                    `).join("")}

                    <div class="comment-box">

                        <input
                            id="c-${post._id}"
                            placeholder="Write comment..."
                        >

                        <button
                            onclick="comment('${post._id}')"
                        >
                            Post
                        </button>

                    </div>

                </div>
            `;

            container.appendChild(div);

        });

    } catch (err) {

        console.log(err);

    }

}

/* ================= TOGGLE REPLY ================= */

function toggleReplyBox(id) {

    document
        .getElementById(`replyBox-${id}`)
        .classList.toggle("hidden");
}

/* ================= LIKE ================= */

async function likePost(id) {

    await fetch(
        `http://localhost:5000/api/posts/like/${id}`,
        {
            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                userId: user._id
            })
        }
    );

    loadPosts();
}

/* ================= COMMENT ================= */

async function comment(id) {

    const text =
        document.getElementById(`c-${id}`).value.trim();

    if (!text) return;

    await fetch(
        `http://localhost:5000/api/posts/comment/${id}`,
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                userId: user._id,
                text
            })
        }
    );

    loadPosts();
}

/* ================= SEND REPLY ================= */

async function sendReply(postId, commentId) {

    const text =
        document.getElementById(`reply-${commentId}`).value.trim();

    if (!text) return;

    await fetch(
        `http://localhost:5000/api/posts/reply/${postId}/${commentId}`,
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                userId: user._id,
                text
            })
        }
    );

    loadPosts();
}

/* ================= TOGGLE COMMENTS ================= */

function toggleComments(id) {

    document
        .getElementById(`comments-${id}`)
        .classList.toggle("hidden");
}

/* ================= USERS ================= */

async function loadUsers() {

    const res =
        await fetch(
            "http://localhost:5000/api/users"
        );

    const users = await res.json();

    const box =
        document.getElementById(
            "suggestionsContainer"
        );

    box.innerHTML = "";

    users
        .filter(u => u._id !== user._id)
        .forEach(u => {

            const isFollowing =
                user.following?.includes(u._id);

            const div =
                document.createElement("div");

            div.className = "suggestion";

            div.innerHTML = `

                <div class="suggestion-left">

                    <img
                        src="${
                            u.profilePic ||
                            'https://cdn-icons-png.flaticon.com/512/149/149071.png'
                        }"
                    >

                    <div>

                        <h4>${u.username}</h4>

                        <span>
                            ${u.followers?.length || 0} followers
                        </span>

                    </div>

                </div>

                <button
                    class="${
                        isFollowing
                        ? "following-btn"
                        : "follow-btn"
                    }"
                    onclick="followUser('${u._id}')"
                >
                    ${
                        isFollowing
                        ? "Following"
                        : "Follow"
                    }
                </button>
            `;

            box.appendChild(div);
        });
}

/* ================= FOLLOW ================= */

async function followUser(id) {

    await fetch(
        "http://localhost:5000/api/users/follow",
        {
            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                currentUserId: user._id,
                targetUserId: id
            })
        }
    );

    const updated =
        await fetch(
            "http://localhost:5000/api/users"
        );

    const users = await updated.json();

    const me =
        users.find(
            u => u._id === user._id
        );

   localStorage.setItem(
    "user",
    JSON.stringify(me)
);

user.followers = me.followers;
user.following = me.following;

loadUsers();
}

/* ================= EDIT PROFILE ================= */

const editModal =
    document.getElementById("editModal");

document.getElementById("editProfileBtn").onclick =
() => {

    editModal.classList.remove("hidden");

    document.getElementById("editName").value =
        user.username || "";

    document.getElementById("editBioInput").value =
        user.bio || "";

    document.getElementById("editLocation").value =
        user.location || "";

    document.getElementById("editWebsite").value =
        user.website || "";

    document.getElementById("editProfession").value =
        user.profession || "";

    document.getElementById("editProfilePreview").src =
        user.profilePic ||
        "https://cdn-icons-png.flaticon.com/512/149/149071.png";
};

/* ================= CLOSE MODAL ================= */

document.getElementById("closeEditModal").onclick =
() => {

    editModal.classList.add("hidden");
};

/* ================= IMAGE PREVIEW ================= */

document.getElementById("editProfileImage").onchange =
function () {

    const file = this.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {

        document.getElementById(
            "editProfilePreview"
        ).src = reader.result;
    };

    reader.readAsDataURL(file);
};

/* ================= SAVE PROFILE ================= */

document.getElementById("saveProfileChanges").onclick =
async () => {

    try {

        let profilePic = user.profilePic;

        const file =
            document.getElementById("editProfileImage").files[0];

        if (file) {

            const reader = new FileReader();

            profilePic = await new Promise(resolve => {

                reader.onload = () =>
                    resolve(reader.result);

                reader.readAsDataURL(file);

            });
        }

        const updatedData = {

            username:
                document.getElementById("editName").value,

            bio:
                document.getElementById("editBioInput").value,

            location:
                document.getElementById("editLocation").value,

            website:
                document.getElementById("editWebsite").value,

            profession:
                document.getElementById("editProfession").value,

            profilePic
        };

        const res = await fetch(
            `http://localhost:5000/api/users/edit/${user._id}`,
            {
                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(updatedData)
            }
        );

        const data = await res.json();

        localStorage.setItem(
            "user",
            JSON.stringify(data.user)
        );

       alert("Profile Updated Successfully ✅");

editModal.classList.add("hidden");

document.getElementById("profileName").innerText =
    data.user.username || "User";

document.getElementById("profileBio").innerText =
    data.user.bio || "";

document.getElementById("profileLocation").innerText =
    data.user.location || "";

document.getElementById("profileWebsite").innerText =
    data.user.website || "";

document.getElementById("profileProfession").innerText =
    data.user.profession || "";

document.getElementById("profilePic").src =
    data.user.profilePic ||
    "https://cdn-icons-png.flaticon.com/512/149/149071.png";
    } catch (err) {

        console.log(err);

        alert("Profile Update Failed ❌");
    }
};
function openLikedPost(post){

    document
        .getElementById("likedPostModal")
        .classList.remove("hidden");

    document
        .getElementById("likedModalImage")
        .src =
        post.images?.[0] || "";

    document
        .getElementById("likedModalUser")
        .innerText =
        post.user?.username || "User";

    document
        .getElementById("likedModalText")
        .innerText =
        post.content || "";

    document
        .getElementById("likedModalStats")
        .innerHTML =
        `❤️ ${post.likes?.length || 0}
         | 💬 ${post.comments?.length || 0}`;
}

document
.getElementById("closeLikedModal")
.onclick = () => {

    document
        .getElementById("likedPostModal")
        .classList.add("hidden");
};
/* ================= INIT ================= */
let allLikedPosts = [];

document.getElementById("viewLikedPostsBtn").onclick =
() => {

    const modal =
        document.getElementById("likedPostsModal");

    const container =
        document.getElementById("likedPostsContainer");

    container.innerHTML = "";

    allLikedPosts.forEach(post => {

        container.innerHTML += `

            <div class="liked-gallery-card">

                ${
                    post.images?.length
                    ?
                    `<img src="${post.images[0]}">`
                    :
                    ""
                }

                <div class="liked-gallery-info">

                    <div class="liked-gallery-user">

                        ${post.user?.username || "User"}

                    </div>

                    <div class="liked-gallery-text">

                        ${(post.content || "").substring(0,80)}

                    </div>

                </div>

            </div>

        `;

    });

    modal.classList.remove("hidden");

};

document.getElementById("closeLikedPosts").onclick =
() => {

    document
        .getElementById("likedPostsModal")
        .classList.add("hidden");

};
loadPosts();

loadUsers();