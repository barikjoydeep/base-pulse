import os
from dotenv import load_dotenv
from coinbase_agentkit import AgentKit, AgentKitConfig
from coinbase_agentkit.wallet_providers import CdpEvmWalletProvider, CdpEvmWalletProviderConfig
from coinbase_agentkit_langchain import get_langchain_tools
from langchain_openai import ChatOpenAI
from langgraph.prebuilt import create_react_agent

load_dotenv()

print("Base Pulse Agent starting...")

wallet_provider = CdpEvmWalletProvider(
    CdpEvmWalletProviderConfig(
        api_key_name=os.getenv("CDP_API_KEY_NAME"),
        api_key_private=os.getenv("CDP_API_KEY_PRIVATE_KEY"),
        network_id=os.getenv("NETWORK_ID", "base-sepolia"),
    )
)

agentkit = AgentKit(AgentKitConfig(wallet_provider=wallet_provider))
tools = get_langchain_tools(agentkit)
llm = ChatOpenAI(model="gpt-4o-mini", temperature=0)
agent = create_react_agent(llm, tools)

print("Base Pulse is ready! Type 'exit' to quit.")
print("Try: What is my wallet address?")

while True:
    user_input = input("\nYou: ")
    if user_input.lower() in ["exit", "quit"]:
        print("Base Pulse stopped.")
        break
    try:
        response = agent.invoke({"messages": [("user", user_input)]})
        print("Base Pulse:", response["messages"][-1].content)
    except Exception as e:
        print(f"Error: {e}")