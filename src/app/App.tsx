import { RouterProvider } from "react-router-dom";
import { router } from "./routes/route";
import { useEffect } from "react";
import { filmsAPI } from "../api/api";
import { Provider } from "react-redux";
import store from "../store/store";


function App() {
  useEffect(() => {
    filmsAPI.getGenres();
  }, []);
  return (
    <>
      <Provider store={store}>
        <RouterProvider router={router} />
      </Provider>
    </>
  );
}

export default App;
