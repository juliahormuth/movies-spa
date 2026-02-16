import { createBrowserRouter } from "react-router-dom";
import { Home } from "./views/Home";
import { RootLayout } from "./views/RootLayout";
import { MovieDetail } from "./views/MovieDetail/MovieDetail";
import { Movies } from "./views/Movies/Movies";


export const routes = createBrowserRouter([
	{
		path: "/",
		element: <RootLayout/>,
		children: [
			{
				path: "/",
				element: <Home/>
			},
			{
				path: "/movies",
				element: <Movies/>
			},
			{
				path: "/movies/:id",
				element: <MovieDetail/>
			}
		]
	}
])