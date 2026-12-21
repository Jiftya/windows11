import React from "react";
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

  const open = (item) => {
    if (apps[item.icon]) {
      dispatch({ type: apps[item.icon].action, payload: "full" });
    } else {
      installApp(item);
    }
  };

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
          <div className="restWindow msfull win11Scroll p-12">
            <div className="text-xl font-semibold">Store</div>
            {items.length == 0 ? (
              <p className="mt-4">Nothing here yet.</p>
            ) : (
              <div className="flex flex-wrap gap-6 mt-8">
                {items.map((item) => (
                  <div key={item.name} className="flex flex-col items-center">
                    <Image className="rounded" w={80} src={
                        item.icon.includes("http")
                          ? item.icon
                          : `img/icon/${item.icon}.png`
                      }
                      ext
                    />
                    <div className="text-sm font-semibold mt-2">
                      {item.name}
                    </div>
                    <div
                      className="instbtn mt-2 handcr"
                      onClick={() => open(item)}
                    >
                      {apps[item.icon] ? "Open" : "Get"}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </LazyComponent>
      </div>
    </div>
  );
};
