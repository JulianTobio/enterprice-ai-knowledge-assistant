from abc import ABC, abstractmethod
from typing import Sequence
from shared.entities.chat import ChatResponse

class BaseLLMRepository(ABC):
    @abstractmethod
    async def generate(self, prompt: str, system_prompt: str = None, **kwargs) -> ChatResponse:
        """Send prompt to LLM provider and return uniform dictionary response."""
        pass

    @abstractmethod
    async def embed(self, input: Sequence[str]) -> Sequence[Sequence[float]]:
        """Send prompt to LLM provider and return uniform dictionary response."""
        pass