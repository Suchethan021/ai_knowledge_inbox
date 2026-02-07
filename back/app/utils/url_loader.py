import requests
from bs4 import BeautifulSoup


def fetch_text_from_url(url: str) -> str:
    response = requests.get(url, timeout=10)
    response.raise_for_status()

    soup = BeautifulSoup(response.text, "html.parser")

    # Remove non-content elements
    for tag in soup(["script", "style", "noscript"]):
        tag.decompose()

    text = soup.get_text(separator=" ")

    # Normalize whitespace
    cleaned_text = " ".join(text.split())

    return cleaned_text
