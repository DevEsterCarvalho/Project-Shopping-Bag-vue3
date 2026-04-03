import { createStore } from "vuex";

export default createStore({
	state: { products: [], productsInBag: [], error: null },

	mutations: {
		loadProducts(state, products) {
			state.products = products;
		},
		loadBag(state, products) {
			state.productsInBag = products;
		},

		addToBag(state, product) {
			state.productsInBag.push(product);
			localStorage.setItem(
				"productsInBag",
				JSON.stringify(state.productsInBag),
			);
		},
		removeFromBag(state, productId) {
			var updateBag = state.productsInBag.filter(
				(item) => productId != item.id,
			);
			state.productsInBag = updateBag;
			localStorage.setItem(
				"productsInBag",
				JSON.stringify(state.productsInBag),
			);
		},
	},

	actions: {
		async loadProducts({ commit }) {
			try {
				const response = await fetch("https://dummyjson.com/products");
				if (!response.ok) {
					throw new Error(`Http error. Status: ${response.status}`);
				}
				const data = await response.json();
				commit("loadProducts", data.products);
			} catch (err) {
				console.error(err);
			}
		},

		loadBag({ commit }) {
			if (localStorage.getItem("productsInBag")) {
				commit("loadBag", JSON.parse(localStorage.getItem("productsInBag")));
			}
		},

		addToBag({ commit }, product) {
			commit("addToBag", product);
		},
		removeFromBag({ commit }, productId) {
			if (confirm("Are you sure you want to remove the item from bag?")) {
				commit("removeFromBag", productId);
			}
		},
	},
	modules: {},
});
