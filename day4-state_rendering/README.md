# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


## setState
1. re-render the component
2. update the state
3. same value is not updated

if the same steState function is called inside in the same function then it is only rendered once only

ex:
onclick={()=>{
setCount(count+1);
setCount(count+1);
setCount(count+1);
}
}

## Batching
it is only rendered once even if we called multipe time it used -->Batching

## solution is Previous state

## hmr -> hot module replacement
project ko monitor karte hai

## bundler
1. esbuild->
    1. indevelpoment
2. rollup
    1. in deployement
