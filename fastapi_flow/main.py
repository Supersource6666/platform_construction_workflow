from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from core.models import FlowGraph
from core.flow_executor import execute_flow
from core.plugin_loader import load_plugins
import traceback

app = FastAPI(title="React Flow + Python Algorithm Engine")

# CORS 配置 - 允许来自前端的请求
origins = [
    "http://localhost:8899",
    "http://127.0.0.1:8899",
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 全局插件注册表
NODE_REGISTRY = {}

@app.on_event("startup")
def startup_event():
    global NODE_REGISTRY
    print("\n" + "="*60)
    print("启动后端服务...")
    print("="*60)
    
    try:
        NODE_REGISTRY = load_plugins("algorithms")
        print("="*60)
        print(f"✓ 加载完成: 共加载 {len(NODE_REGISTRY)} 个算法")
        if NODE_REGISTRY:
            print("\n已加载的算法:")
            for name in sorted(NODE_REGISTRY.keys()):
                print(f"  - {name}")
        else:
            print("⚠ 警告: 没有加载任何算法!")
        print("="*60 + "\n")
    except Exception as e:
        print(f"✗ 启动失败: {e}")
        traceback.print_exc()
        raise

@app.get("/api/health")
def health_check():
    """健康检查端点"""
    return {
        "status": "ok",
        "algorithms_count": len(NODE_REGISTRY),
        "algorithms": list(NODE_REGISTRY.keys()) if NODE_REGISTRY else []
    }

@app.post("/api/run-flow")
def run_flow(flow: FlowGraph):
    """执行工作流"""
    try:
        print(f"\n[工作流执行] 接收到 {len(flow.nodes)} 个节点, {len(flow.edges)} 条边")
        result = execute_flow(flow, NODE_REGISTRY)
        print(f"[工作流执行] 成功完成")
        return {"status": "success", "result": result}
    except Exception as e:
        error_msg = str(e)
        print(f"[✗ 工作流执行错误] {error_msg}")
        traceback.print_exc()
        return {"status": "error", "error": error_msg}
