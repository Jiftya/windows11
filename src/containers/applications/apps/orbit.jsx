import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Icon, ToolBar } from "../../../utils/general";
import "./assets/orbit.scss";

const toUrl = (text) => {
  const q = text.trim();
  if (/^https?:\/\//i.test(q)) return q;
  if (/^[^\s]+\.[a-z]{2,}(\/\S*)?$/i.test(q)) return "https://" + q;
  return "https://www.bing.com/search?q=" + encodeURIComponent(q);
};

const links = [
  ["Bing", "https://www.bing.com"],
  ["Wikipedia", "https://www.wikipedia.org"],
  ["Archive", "https://archive.org"],
];

let nextId = 1;
// url "" is the new tab page
const newTab = () => ({
  id: nextId++,
  history: [""],
  pos: 0,
  text: "",
  load: 0,
});

export const Browser = (props) => {
  const wnapp = useSelector((state) => state.apps[props.icon]);
  const [tabs, setTabs] = useState(() => [newTab()]);
  const [activeId, setActive] = useState(() => tabs[0].id);
  if (!wnapp) return null;

  const tab = tabs.find((x) => x.id == activeId) || tabs[0];
  const update = (changes) =>
    setTabs(tabs.map((x) => (x.id == tab.id ? { ...x, ...changes } : x)));

  const go = (pos, history = tab.history) =>
    update({ history, pos, text: history[pos] });

  const submit = (e) => {
    if (e.key != "Enter" || !e.target.value.trim()) return;
    const url = toUrl(e.target.value);
    go(tab.pos + 1, [...tab.history.slice(0, tab.pos + 1), url]);
  };

  const addTab = () => {
    const t = newTab();
    setTabs([...tabs, t]);
    setActive(t.id);
  };

  const closeTab = (e, id) => {
    e.stopPropagation();
    let rest = tabs.filter((x) => x.id != id);
    if (!rest.length) rest = [newTab()];
    setTabs(rest);
    if (id == tab.id) setActive(rest[rest.length - 1].id);
  };

  return (
    <div
      className="orbit floatTab dpShad lightWindow"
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
        name={wnapp.name}
        noinvert
      />
      <div className="windowScreen flex flex-col" data-dock="true">
        <div className="orbitTabs">
          {tabs.map((t) => (
            <div
              key={t.id}
              className="orbitTab"
              data-on={t.id == tab.id}
              onClick={() => setActive(t.id)}
            >
              <span>
                {t.history[t.pos].replace(/^https?:\/\/(www\.)?/, "") ||
                  "New tab"}
              </span>
              <button title="Close tab" onClick={(e) => closeTab(e, t.id)}>
                x
              </button>
            </div>
          ))}
          <button className="orbitAdd" title="New tab" onClick={addTab}>
            +
          </button>
        </div>
        <div className="orbitBar">
          <button
            title="Back"
            disabled={tab.pos == 0}
            onClick={() => go(tab.pos - 1)}
          >
            <Icon fafa="faArrowLeft" width={14} />
          </button>
          <button
            title="Forward"
            disabled={tab.pos == tab.history.length - 1}
            onClick={() => go(tab.pos + 1)}
          >
            <Icon fafa="faArrowRight" width={14} />
          </button>
          <button title="Reload" onClick={() => update({ load: tab.load + 1 })}>
            <Icon fafa="faRedo" width={13} />
          </button>
          <input
            value={tab.text}
            onChange={(e) => update({ text: e.target.value })}
            onKeyDown={submit}
            placeholder="Search or type an address"
          />
        </div>
        <div className="orbitPages">
          {tabs.map((t) => (
            <div key={t.id} className="orbitPage" data-on={t.id == tab.id}>
              {t.history[t.pos] ? (
                <iframe
                  key={t.pos + "-" + t.load}
                  src={t.history[t.pos]}
                  title="page"
                  frameBorder="0"
                ></iframe>
              ) : (
                <div className="orbitHome">
                  <div className="orbitHero">
                    <i className="wave" />
                    <i className="ring r1" />
                    <i className="ring r2" />
                    <i className="ring r3" />
                    <i className="core" />
                    <h1>Orbit</h1>
                  </div>
                  <input
                    value={t.text}
                    onChange={(e) => update({ text: e.target.value })}
                    onKeyDown={submit}
                    placeholder="Where to?"
                  />
                  <div className="orbitTiles">
                    {links.map(([name, url]) => (
                      <button
                        key={name}
                        onClick={() =>
                          go(t.pos + 1, [...t.history.slice(0, t.pos + 1), url])
                        }
                      >
                        <b>{name[0]}</b>
                        {name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
