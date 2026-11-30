from rq import Queue

class QueueService:
    def __init__(self, queue: Queue):
        self.queue = queue

    def queue_file_embedding(self, file_path: str, file_name: str, file_id: int) -> str:
        job =self.queue.enqueue("shared.tasks.file_embedding", file_path=file_path, file_name=file_name, file_id=file_id)
        return job.id