import requests
from bs4 import BeautifulSoup
import pandas as pd
import re

def fetch_company_info(url):
    # Send an HTTP request to the provided URL
    response = requests.get(url)
    response.raise_for_status()  # Ensure the request was successful

    # Parse the HTML content using BeautifulSoup
    soup = BeautifulSoup(response.text, 'html.parser')

    # Find the <div> tag containing the data
    div_tag = soup.find('div', class_="company-info")  # Update class name as per your HTML structure

    # Check if the div_tag was found
    if not div_tag:
        raise ValueError(f"No div found with the specified class 'company-info' at {url}")

    # Extract data from the <div> tag
    data = []
    for item in div_tag.find_all('li'):  # Update tag name if necessary
        # Extract desired information from the item
        text_data = item.text.strip()
        # Append the extracted data to the list
        data.append(text_data)

    formatted_data = []
    for item in data:
        # Split each item at '\n' to separate the key and value
        parts = item.split('\n')

        # Extract the key and value
        key = parts[0].strip()  # First part is the key
        value = ''.join(parts[1:]).strip()  # Join remaining parts to get the value

        # Format the key and value and remove extra spaces
        formatted_key = key
        formatted_value = ' '.join(value.split())  # Remove extra spaces
        formatted_data.append((formatted_key, formatted_value))

    # Create a DataFrame from the formatted data
    df = pd.DataFrame(formatted_data, columns=['', 'Value'])
    df = df.T
    df.columns = df.iloc[0]
    df = df[1:]
    df.reset_index(drop=True, inplace=True)
    return df

def fetch_and_process_data(url):
    response = requests.get(url)
    response.raise_for_status()  # Ensure the request was successful
    content = response.content
    all_data = pd.read_html(content)

    # Process Revenue Data
    all_data[0].rename(columns={'Unnamed: 0': 'Parameter'}, inplace=True)
    all_data[0].set_index('Parameter', inplace=True)
    Revenue = all_data[0].iloc[:, -1:]
    Revenue.index = Revenue.index.map(lambda x: re.sub(r'[^\x00-\x7F]+',' ', x))
    revenue = Revenue.T.reset_index(drop=True)
    revenue = revenue.drop(columns = 'Raw PDF' , axis = 1)

    # Process Holdings Data
    all_data[9].rename(columns={'Unnamed: 0': 'Parameter'}, inplace=True)
    all_data[9].set_index('Parameter', inplace=True)
    holdings = all_data[9].iloc[:5, -1:].T.reset_index(drop=True)

    # Combine DataFrames
    final_data = pd.concat([holdings, revenue], axis=1)

    return final_data

def fetch_and_process_all_data(url):
    # Fetch company info data
    company_info_df = fetch_company_info(url)

    # Fetch and process financial data
    financial_data_df = fetch_and_process_data(url)

    # Concatenate the company info DataFrame with the financial data DataFrame
    all_data = pd.concat([company_info_df, financial_data_df], axis=1)

    return all_data

# Example usage:
url = 'https://www.screener.in/company/TATAMOTORS/consolidated/'
all_data_df = fetch_and_process_all_data(url)
print(all_data_df)