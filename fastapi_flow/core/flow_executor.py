import networkx as nx
from .models import FlowGraph
import traceback

def execute_flow(flow: FlowGraph, registry):
    # 构建有向图
    G = nx.DiGraph()
    for n in flow.nodes:
        print(f"[节点加载] ID: {n.id}, Type: {n.type}, NodeName: {n.nodeName}, Label: {n.data.get('label', 'Unknown')}")
        G.add_node(n.id, type=n.type, nodeName=n.nodeName, data=n.data)
    for e in flow.edges:
        G.add_edge(e.source, e.target)

    # 拓扑排序
    try:
        execution_order = list(nx.topological_sort(G))
    except nx.NetworkXUnfeasible:
        raise ValueError("The flow graph has a cycle and cannot be executed.")
        
    results = {}

    for node_id in execution_order:
        try:
            node = G.nodes[node_id]
            node_type = node.get("type")
            node_name = node.get("nodeName")
            params = node.get("data", {})
            node_label = params.get("label", "Unknown")

            print(f"\n[执行节点] ID: {node_id}, Type: {node_type}, NodeName: {node_name}, Label: {node_label}")

            # 跳过输出节点（type == 'OutputNode'）
            if node_type == 'OutputNode':
                # 输出节点直接传递上游数据
                parents = list(G.predecessors(node_id))
                if len(parents) == 1:
                    results[node_id] = results[parents[0]]
                else:
                    results[node_id] = None
                print(f"[↪ 输出节点] {node_name or node_label or '输出节点'}")
                continue

            # 优先使用 nodeName（后端算法名称），其次使用 type
            algorithm_name = node_name or node_type
            
            # 验证 algorithm_name
            if not algorithm_name:
                raise ValueError(
                    f"节点 {node_id} (label: {node_label}) 缺少 type 和 nodeName\n"
                    f"节点数据: type={node_type}, nodeName={node_name}"
                )
            
            if algorithm_name not in registry:
                available = sorted(list(registry.keys()))
                raise ValueError(
                    f"Unknown algorithm: {algorithm_name} (type: {node_type}, label: {node_label})\n"
                    f"Available algorithms: {available}"
                )

            func = registry[algorithm_name]

            # 查找父节点
            parents = list(G.predecessors(node_id))
            
            input_data = None
            if len(parents) == 1:
                input_data = results[parents[0]]
            elif len(parents) > 1:
                input_data = [results[p] for p in parents]

            print(f"[参数] {algorithm_name}: {params}")
            results[node_id] = func(input_data, params)
            print(f"[✓ 执行成功] {algorithm_name}")
            
        except KeyError as e:
            error_msg = f"节点 {node_id} 数据错误: 缺少键 {e}"
            print(f"[✗ 执行失败] {error_msg}")
            traceback.print_exc()
            raise ValueError(error_msg)
        except Exception as e:
            error_msg = f"节点 {node_id} 执行失败: {str(e)}"
            print(f"[✗ 执行失败] {error_msg}")
            traceback.print_exc()
            raise

    # 返回最后一个节点输出
    if not execution_order:
        return None
    return results[execution_order[-1]]
