import { useState, useEffect } from "react";
import "./App.css";
import {
  ExternalLink,
  Terminal,
  Search,
  Plus,
  Settings,
  X,
  Globe,
  Code,
  Sun,
  Moon,
} from "lucide-react";

// 定义工具类型
interface ToolItem {
  id: string;
  name: string;
  type: "link" | "script";
  path: string;
  icon?: string;
}

function App() {
  const [activeTab, setActiveTab] = useState("links");
  const [isDark, setIsDark] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  // 新增工具表单状态
  const [newTool, setNewTool] = useState({
    name: "",
    path: "",
    type: "link" as "link" | "script",
  });

  // 窗口控制逻辑
  const handleWindowMin = () => (window as any).ipcRenderer.send("window-min");
  const handleWindowMax = () => (window as any).ipcRenderer.send("window-max");
  const handleWindowClose = () =>
    (window as any).ipcRenderer.send("window-close");

  // 主题切换逻辑
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  return (
    <div className="h-screen w-screen flex flex-col glass-card overflow-hidden">
      <header className="title-bar">
        <div className="text-sm font-bold tracking-wider opacity-60">
          ELECTRON TOOLS
        </div>
        <div className="window-controls">
          <div
            className="control-btn bg-yellow-500/80"
            onClick={handleWindowMin}
          />
          <div
            className="control-btn bg-green-500/80"
            onClick={handleWindowMax}
          />
          <div
            className="control-btn bg-red-500/80"
            onClick={handleWindowClose}
          />
        </div>
      </header>

      <main className="flex-1 p-6 overflow-y-auto">
        <div className="flex justify-between items-center mb-8 gap-4">
          <div className="flex-1 max-w-md flex items-center gap-3 bg-gray-100/50 dark:bg-white/5 border border-gray-200 dark:border-white/10 px-4 py-2 rounded-xl">
            <Search size={18} className="opacity-40" />
            <input
              type="text"
              placeholder="搜索工具或链接..."
              className="bg-transparent border-none outline-none w-full text-sm"
            />
          </div>
          <div className="flex gap-3">
            <button className="icon-btn" onClick={() => setIsDark(!isDark)}>
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button className="icon-btn" onClick={() => setShowAddModal(true)}>
              <Plus size={20} />
            </button>
            <button
              className="icon-btn"
              onClick={() => setShowSettings(!showSettings)}
            >
              <Settings size={20} />
            </button>
          </div>
        </div>

        {showSettings && (
          <div className="bg-gray-100/50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl p-6 mb-8 animate-in slide-in-from-top-2 duration-300">
            <h3 className="font-bold mb-4">设置</h3>
            <div className="flex items-center gap-4 text-sm">
              <span className="opacity-60">当前模式:</span>
              <span className="font-medium">
                {isDark ? "夜间模式" : "日间模式"}
              </span>
            </div>
          </div>
        )}

        <nav className="flex gap-8 mb-8 border-b border-gray-200 dark:border-white/10">
          <button
            className={`tab-item ${activeTab === "links" ? "active" : ""}`}
            onClick={() => setActiveTab("links")}
          >
            <ExternalLink size={18} />
            <span>网页链接</span>
          </button>
          <button
            className={`tab-item ${activeTab === "scripts" ? "active" : ""}`}
            onClick={() => setActiveTab("scripts")}
          >
            <Terminal size={18} />
            <span>本地脚本</span>
          </button>
        </nav>

        <section className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-5">
          {/* 这里稍后会渲染从 electron-store 加载的数据 */}
          <div className="col-span-full py-20 text-center opacity-40">
            <p>还没有添加任何工具，点击右上角的 + 开始吧</p>
          </div>
        </section>
      </main>

      {/* 新增工具对话框 */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-[#1e1e1e] w-full max-w-md rounded-2xl border border-gray-200 dark:border-white/10 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="px-6 py-4 flex justify-between items-center border-b border-gray-200 dark:border-white/10">
              <h2 className="font-bold">新增工具</h2>
              <button
                className="opacity-40 hover:opacity-100"
                onClick={() => setShowAddModal(false)}
              >
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-5">
              <div className="space-y-2">
                <label className="text-xs font-bold opacity-40 uppercase tracking-tighter">
                  名称
                </label>
                <input
                  type="text"
                  value={newTool.name}
                  onChange={(e) =>
                    setNewTool({ ...newTool, name: e.target.value })
                  }
                  placeholder="例如: GitHub"
                  className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 px-4 py-2.5 rounded-lg outline-none focus:border-blue-500 transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold opacity-40 uppercase tracking-tighter">
                  地址/路径
                </label>
                <input
                  type="text"
                  value={newTool.path}
                  onChange={(e) =>
                    setNewTool({ ...newTool, path: e.target.value })
                  }
                  placeholder="https://... 或 C:\path\to\script"
                  className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 px-4 py-2.5 rounded-lg outline-none focus:border-blue-500 transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold opacity-40 uppercase tracking-tighter">
                  类型
                </label>
                <div className="flex gap-3">
                  <button
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border transition-all ${
                      newTool.type === "link"
                        ? "bg-blue-500 border-blue-500 text-white"
                        : "bg-gray-50 dark:bg-white/5 border-gray-200 dark:border-white/10 opacity-60"
                    }`}
                    onClick={() => setNewTool({ ...newTool, type: "link" })}
                  >
                    <Globe size={16} /> 网页链接
                  </button>
                  <button
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border transition-all ${
                      newTool.type === "script"
                        ? "bg-blue-500 border-blue-500 text-white"
                        : "bg-gray-50 dark:bg-white/5 border-gray-200 dark:border-white/10 opacity-60"
                    }`}
                    onClick={() => setNewTool({ ...newTool, type: "script" })}
                  >
                    <Code size={16} /> 本地脚本
                  </button>
                </div>
              </div>
            </div>
            <div className="px-6 py-4 bg-gray-50 dark:bg-white/5 flex justify-end gap-3">
              <button
                className="px-5 py-2 rounded-lg border border-gray-200 dark:border-white/10 font-bold hover:bg-gray-200 dark:hover:bg-white/10 transition-colors"
                onClick={() => setShowAddModal(false)}
              >
                取消
              </button>
              <button className="px-5 py-2 rounded-lg bg-blue-500 text-white font-bold hover:bg-blue-600 transition-colors">
                保存
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
