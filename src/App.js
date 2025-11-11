import React, { useState } from "react";
import "./App.css";
import productsData from "./barcode.json";

export default function BarcodeReader() {
  const [barcode, setBarcode] = useState("");
  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);

  // Criar um mapa de produtos para busca rápida
  const productMap = {};
  productsData.products.forEach((prod) => {
    productMap[prod.barcode] = prod;
  });

  const handleSearch = () => {
    setSearched(true);
    setError("");
    setProduct(null);

    if (!barcode.trim()) {
      setError("Por favor, insira um código de barras.");
      return;
    }

    const foundProduct = productMap[barcode];
    if (foundProduct) {
      setProduct(foundProduct);
    } else {
      setError(`Produto com código de barras "${barcode}" não encontrado.`);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleClear = () => {
    setBarcode("");
    setProduct(null);
    setError("");
    setSearched(false);
  };

  // Obter os primeiros 3 códigos de exemplo
  const exampleBarcodes = productsData.products.slice(0, 3).map((p) => p.barcode);

  return (
    <div className="container">
      <div className="wrapper">
        {/* Header */}
        <div className="header">
          <div className="icon-container">
            <div className="icon">📊</div>
          </div>
          <h1 className="title">Consulte Já</h1>
          <p className="subtitle">Leia o código de barras para visualizar informações do produto</p>
        </div>

        {/* Input Card */}
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Código de Barras</h2>
            <p className="card-description">Digite ou escaneie o código do produto</p>
          </div>
          <input
            type="text"
            placeholder="Ex: 123456789012"
            value={barcode}
            onChange={(e) => setBarcode(e.target.value)}
            onKeyPress={handleKeyPress}
            className="input"
            autoFocus
          />
          <div className="button-container">
            <button onClick={handleSearch} className="button button-primary">
              Buscar Produto
            </button>
            <button onClick={handleClear} className="button button-secondary">
              Limpar
            </button>
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="alert alert-error">
            <span>⚠️</span>
            <span>{error}</span>
          </div>
        )}

        {/* Product Result Card */}
        {product && (
          <div className="alert alert-success">
            <span>✓</span>
            <span>Produto encontrado com sucesso!</span>
          </div>
        )}

        {product && (
          <div className="product-card">
            <div className="product-header">
              <h3 className="product-title">Detalhes do Produto</h3>
            </div>
            <div className="product-content">
              <div className="product-field">
                <p className="product-label">Nome do Produto</p>
                <p className="product-name">{product.name}</p>
              </div>
              <div className="product-field">
                <p className="product-label">Preço</p>
                <p className="product-price">
                  R$ {product.price.toFixed(2).replace(".", ",")}
                </p>
              </div>
              <div className="product-field">
                <p className="product-label">Categoria</p>
                <p className="product-name">{product.category}</p>
              </div>
              <div className="product-field">
                <p className="product-label">Estoque</p>
                <p className="product-name">{product.stock} unidades</p>
              </div>
              <div className="product-field">
                <p className="product-label">Código de Barras</p>
                <p className="product-barcode">{barcode}</p>
              </div>
            </div>
          </div>
        )}

        {/* Example Barcodes Info */}
        {!searched && (
          <div className="card example-card">
            <h3 className="example-title">Códigos de Exemplo</h3>
            <p className="example-text">Teste com um desses códigos:</p>
            <ul className="example-list">
              {exampleBarcodes.map((code) => (
                <li key={code}>{code}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
