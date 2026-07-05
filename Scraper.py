from flask import Flask, render_template, request, jsonify
import requests
from bs4 import BeautifulSoup
import os

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/scrape', methods=['POST'])
def scrape():
    data = request.json
    url = data.get('url')
    opcao = data.get('opcao')
    
    if not url:
        return jsonify({'error': 'URL é obrigatória'}), 400
    
    try:
        response = requests.get(url)
        soup = BeautifulSoup(response.content, "html.parser")
        resultados = []
        
        if opcao == "1":
            elementos = soup.find_all('h1')
            for elem in elementos:
                resultados.append(elem.get_text(strip=True))
            tipo = "Títulos (h1)"
        elif opcao == "2":
            elementos = soup.find_all('h2')
            for elem in elementos:
                resultados.append(elem.get_text(strip=True))
            tipo = "Subtítulos (h2)"
        elif opcao == "3":
            elementos = soup.find_all('p')
            for elem in elementos:
                texto = elem.get_text(strip=True)
                if texto:
                    resultados.append(texto)
            tipo = "Parágrafos"
        elif opcao == "4":
            elementos = soup.find_all('a')
            for elem in elementos:
                href = elem.get('href', 'Sem link')
                texto = elem.get_text(strip=True) or 'Sem texto'
                resultados.append({'texto': texto, 'link': href})
            tipo = "Links"
        elif opcao == "5":
            elementos = soup.find_all(text=True)
            for elem in elementos:
                texto = elem.strip()
                if texto and len(texto) > 1:
                    resultados.append(texto)
            tipo = "Todos os textos"
        else:
            return jsonify({'error': 'Opção inválida'}), 400
        
        return jsonify({
            'success': True,
            'tipo': tipo,
            'quantidade': len(resultados),
            'resultados': resultados
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(debug=False, host='0.0.0.0', port=port)