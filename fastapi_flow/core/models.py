from pydantic import BaseModel
from typing import List, Dict, Any, Optional

class FlowNode(BaseModel):
    id: str
    type: str
    nodeName: Optional[str] = None  # 后端算法名称
    data: Dict[str, Any] = {}

class FlowEdge(BaseModel):
    source: str
    target: str

class FlowGraph(BaseModel):
    nodes: List[FlowNode]
    edges: List[FlowEdge]
