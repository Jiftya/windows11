import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Image, ToolBar, LazyComponent } from "../../../utils/general";
import "./assets/store.scss";
import items from "./assets/store.json";
import { installApp } from "../../../actions";

// Add your Store items to ./assets/store.json
export const MicroStore = () => {
  const apps = useSelector((state) => state.apps);
  const wnapp = useSelector((state) => state.apps.store);
  const dispatch = useDispatch();
  const [page, setPage] = useState("Home");
  const [query, setQuery] = useState("");

  const open = (item) => {
    if (apps[item.icon]) {
      dispatch({ type: apps[item.icon].action, payload: "full" });
    } else {
      installApp(item);
    }
  };

  const list = items.filter(
    (x) =>
      x.name.toLowerCase().includes(query.trim().toLowerCase()) &&
      (page == "Home" || apps[x.icon])
  );
  const featured = page == "Home" && !query && items[0];

  const logo = (item, w) => (
    <Image
      w={w}
      src={item.icon.includes("http") ? item.icon : `img/icon/${item.icon}.png`}
      ext
    />
  );
  const button = (item) => (
    <button className="msBtn" onClick={() => open(item)}>
      {apps[item.icon] ? "Open" : "Get"}
    </button>
  );

  return (
    <div
      className="wnstore floatTab dpShad"
      data-size={wnapp.size}
      data-max={wnapp.max}
      style={{
        ...(wnapp.size == "cstm" ? wnapp.dim : null),
        zIndex: wnapp.z,
      }}
      data-hide={wnapp.hide}
      id={wnapp.icon + "App"}
    >
      <ToolBar
        app={wnapp.action}
        icon={wnapp.icon}
        size={wnapp.size}
        name="Store"
      />
      <div className="windowScreen flex">
        <LazyComponent show={!wnapp.hide}>
          <div className="msLayout">
            <nav className="msNav">
              {["Home", "Library"].map((name) => (
                <button
                  key={name}
                  data-on={page == name}
                  onClick={() => setPage(name)}
                >
                  {name}
                </button>
              ))}
            </nav>
            <main className="msMain win11Scroll">
              <input
                className="msSearch"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search apps"
              />
              {featured && (
                <section className="msHero">
                  <div>
                    <h2>{featured.name}</h2>
                    <p>{featured.about}</p>
                    {button(featured)}
                  </div>
                  {logo(featured, 96)}
                </section>
              )}
              <h3>
                {page == "Home" ? "All apps" : "Installed from the Store"}
              </h3>
              {list.length == 0 ? (
                <p className="msEmpty">
                  {query
                    ? "No apps match your search."
                    : "Nothing installed yet. Get an app from Home."}
                </p>
              ) : (
                <div className="msGrid">
                  {list.map((item) => (
                    <div key={item.name} className="msCard">
                      {logo(item, 56)}
                      <div>
                        <strong>{item.name}</strong>
                        <span>{item.type == "app" ? "App" : item.type}</span>
                      </div>
                      {button(item)}
                    </div>
                  ))}
                </div>
              )}
            </main>
          </div>
        </LazyComponent>
      </div>
    </div>
  );
};
