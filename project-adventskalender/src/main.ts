import "./styles.css";
import { createApp } from "./ui/app";
import { initSnow } from "./ui/snow";

const root = document.querySelector<HTMLElement>("#app");
if (!root) {
	throw new Error("App root #app not found in index.html");
}

initSnow(root);
createApp(root);
