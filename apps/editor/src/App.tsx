import { BrowserRouter, Route, Routes } from "react-router-dom"
import routes from "@/routes";
import React from "react";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        {
          routes.map((route, index) => {
            const Layout = route.layout || React.Fragment;  // 如果没有指定布局，则使用默认的 React.Fragment（即无布局）
            return (
              <Route
                key={index}
                path={route.path}
                element={
                  <Layout>
                    {route.element}
                  </Layout>
                }
              />
            );
          })
        }
      </Routes>
    </BrowserRouter>
  )
}
export default App
