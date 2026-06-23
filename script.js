// const products = [
//     {
//         id: 1,
//         title: "Nike Shoes",
//         price: 2999,
//         image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
//     },

//     {
//         id: 2,
//         title: "Headphones",
//         price: 1999,
//         image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
//     },

//     {
//         id: 3,
//         title: "Watch",
//         price: 3999,
//         image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30"
//     }
// ]

// const productContainer =
//     document.getElementById("productContainer")



// function displayProducts(items) {

//     productContainer.innerHTML = ""

//     items.forEach((product) => {

//         productContainer.innerHTML += `

//       <div class="shadow-lg rounded-xl overflow-hidden hover:scale-105 transition">

//         <img
//           src="${product.image}"
//           class="h-72 w-full object-cover"
//         >

//         <div class="p-5">

//           <h3 class="text-2xl font-semibold">
//             ${product.title}
//           </h3>

//           <p class="text-gray-600 mt-2">
//             ₹${product.price}
//           </p>

//           <button
//   data-id="${product.id}"
//   class="addToCartBtn mt-4 bg-black text-white px-5 py-2 rounded"
// >
//   Add to Cart
// </button>

//         </div>

//       </div>

//     `
//     })
// }
// displayProducts(products)
// document.addEventListener("click", (e) => {

//     if (
//         e.target.classList.contains("addToCartBtn")
//     ) {

//         const id =
//             Number(e.target.dataset.id)

//         const selectedProduct =
//             products.find((product) => {

//                 return product.id === id

//             })

//         cart.push(selectedProduct)

//         updateCartCount()
//         displayCartItems()
//         updateTotal()
//         localStorage.setItem(
//             "cart",
//             JSON.stringify(cart)
//         )

//     }
//     if (
//         e.target.classList.contains("removeBtn")
//     ) {

//         const index =
//             e.target.dataset.index

//         cart.splice(index, 1)

//         updateCartCount()

//         displayCartItems()
//         updateTotal()
//         localStorage.setItem(
//             "cart",
//             JSON.stringify(cart)
//         )

//     }

// })


// function updateCartCount() {

//     cartCount.innerText = cart.length

// }


// const searchInput =
//     document.getElementById("searchInput");

// searchInput.addEventListener("input", () => {

//     const value =
//         searchInput.value.toLowerCase()

//     const filteredProducts =
//         products.filter((product) => {

//             return product.title
//                 .toLowerCase()
//                 .includes(value)

//         })

//     displayProducts(filteredProducts);
//     console.log(filteredProducts)



// })

// let cart =
// JSON.parse(
//   localStorage.getItem("cart")
// ) || []
// const cartCount =
//     document.getElementById("cartCount")

// const cartItems =
//     document.getElementById("cartItems")

// function displayCartItems() {

//     cartItems.innerHTML = ""

//     cart.forEach((item, index) => {

//         cartItems.innerHTML += `

//       <div class="flex gap-4 mb-5 border-b pb-4">

//         <img
//           src="${item.image}"
//           class="w-20 h-20 object-cover rounded"
//         >

//         <div>

//           <h3 class="font-bold">
//             ${item.title}
//           </h3>

//           <p>
//             ₹${item.price}
//           </p>

//           <button
//             data-index="${index}"
//             class="removeBtn text-red-500 mt-2"
//           >
//             Remove
//           </button>

//         </div>

//       </div>

//     `
//     })
// }

// const totalPrice =
//     document.getElementById("totalPrice")

// function updateTotal() {

//     let total = 0

//     cart.forEach((item) => {

//         total += item.price

//     })

//     totalPrice.innerText =
//         `Total: ₹${total}`

// }


const products = [
    {
        id: 1,
        title: "Nike Shoes",
        price: 2999,
        category: "Shoes",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
    },

    {
        id: 2,
        title: "Headphones",
        price: 1999,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
    },

    {
        id: 3,
        title: "Watch",
        price: 3999,
        category: "Fashion",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30"
    }
]



/* =========================
   DOM SELECTIONS
========================= */

const productContainer =
    document.getElementById("productContainer")

const searchInput =
    document.getElementById("searchInput")

const cartCount =
    document.getElementById("cartCount")

const cartItems =
    document.getElementById("cartItems")

const totalPrice =
    document.getElementById("totalPrice")



/* =========================
   LOCAL STORAGE CART
========================= */

let cart =
    JSON.parse(
        localStorage.getItem("cart")
    ) || []



/* =========================
   DISPLAY PRODUCTS
========================= */

function displayProducts(items) {

    productContainer.innerHTML = ""

    items.forEach((product) => {

        productContainer.innerHTML += `

        <div class="shadow-lg rounded-xl overflow-hidden hover:scale-105 transition">

            <img
                src="${product.image}"
                class="h-72 w-full object-cover"
            >

            <div class="p-5">

                <h3 class="text-2xl font-semibold">
                    ${product.title}
                </h3>

                <p class="text-gray-600 mt-2">
                    ₹${product.price}
                </p>

                <button
                    data-id="${product.id}"
                    class="addToCartBtn mt-4 bg-black text-white px-5 py-2 rounded"
                >
                    Add To Cart
                </button>

            </div>

        </div>

        `
    })
}



/* =========================
   INITIAL PRODUCT RENDER
========================= */

displayProducts(products)



/* =========================
   SEARCH FUNCTIONALITY
========================= */

searchInput.addEventListener("input", () => {

    const value =
        searchInput.value.toLowerCase()

    const filteredProducts =
        products.filter((product) => {

            return product.title
                .toLowerCase()
                .includes(value)

        })

    displayProducts(filteredProducts)

})



/* =========================
   UPDATE CART COUNT
========================= */

function updateCartCount() {

    cartCount.innerText = cart.length

}



/* =========================
   DISPLAY CART ITEMS
========================= */

function displayCartItems() {

    cartItems.innerHTML = ""

    cart.forEach((item, index) => {

        cartItems.innerHTML += `

        <div class="flex gap-4 mb-5 border-b pb-4">

            <img
                src="${item.image}"
                class="w-20 h-20 object-cover rounded"
            >

            <div>

                <h3 class="font-bold">
                    ${item.title}
                </h3>

                <p>
                    ₹${item.price}
                </p>

                <button
                    data-index="${index}"
                    class="removeBtn text-red-500 mt-2"
                >
                    Remove
                </button>

            </div>

        </div>

        `
    })

}



/* =========================
   UPDATE TOTAL PRICE
========================= */

function updateTotal() {

    let total = 0

    cart.forEach((item) => {

        total += item.price

    })

    totalPrice.innerText =
        `Total: ₹${total}`

}



/* =========================
   ADD / REMOVE CART ITEMS
========================= */

document.addEventListener("click", (e) => {

    /* ADD TO CART */

    if (
        e.target.classList.contains("addToCartBtn")
    ) {

        const id =
            Number(e.target.dataset.id)

        const selectedProduct =
            products.find((product) => {

                return product.id === id

            })

        cart.push(selectedProduct)

        updateCartCount()

        displayCartItems()

        updateTotal()

        localStorage.setItem(
            "cart",
            JSON.stringify(cart)
        )

    }



    /* REMOVE PRODUCT */

    if (
        e.target.classList.contains("removeBtn")
    ) {

        const index =
            e.target.dataset.index

        cart.splice(index, 1)

        updateCartCount()

        displayCartItems()

        updateTotal()

        localStorage.setItem(
            "cart",
            JSON.stringify(cart)
        )

    }
    if (
        e.target.classList.contains("filterBtn")
    ) {
        const category =
            e.target.dataset.category
        if (category === "All") {

            displayProducts(products)

        }
        else {

            const filteredProducts =
                products.filter((product) => {

                    return (
                        product.category === category
                    )

                })

            displayProducts(filteredProducts)

        }

    }

})



/* =========================
   INITIAL UI RENDER
========================= */

updateCartCount()

displayCartItems()

updateTotal()
