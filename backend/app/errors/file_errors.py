class FileError(Exception):
    """Base exception for all file management errors."""
    pass

class FileExtensionNotAllowedError(FileError):
    pass

class FileTooLargeError(FileError):
    pass

class FileNotFoundError(FileError):
    pass