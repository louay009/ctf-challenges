from flask import Flask, render_template
from models import db
from config import Config
from flask import Response, request, session
from lxml import etree as ET
from models import Product
from flask_migrate import Migrate
from io import BytesIO

app = Flask(__name__)

# Load configuration settings from Config class
app.config.from_object(Config)
app.secret_key = 'theabyss'
migrate = Migrate(app, db)
# Initialize the database with the Flask app
db.init_app(app)
def get_leaf_text(elem):
    """Recursively gather all text from leaf nodes."""
    if len(elem) == 0:
        return elem.text or ''
    return ''.join(get_leaf_text(child) for child in elem)

@app.route('/products.xml')
def products_xml():
    # Create the root element
    root = ET.Element('store')

    # Query the products from the database
    products = Product.query.all()
    
    # Loop through products and add them to the XML
    for product in products:
        product_element = ET.SubElement(root, 'product')
        
        name = ET.SubElement(product_element, 'name')
        name.text = product.name
        
        price = ET.SubElement(product_element, 'price')
        price.text = str(product.price)
        
        description = ET.SubElement(product_element, 'description')
        description.text = product.description
        
        stock = ET.SubElement(product_element, 'stock')
        stock.text = str(product.stock)
        
    # Convert the XML tree to a string
    xml_data = ET.tostring(root, encoding='utf-8', method='xml')

    # Return the XML as a response
    return Response(xml_data, mimetype='application/xml')


@app.route('/')
def home():

    if 'bearer' not in session:
        session['bearer'] = "hollowknight"
    # Dynamically generate the XML
    tree = ET.ElementTree(ET.fromstring(products_xml().data))  # Fetch the XML dynamically
    root = tree.getroot()

    # Extract products from the XML
    products = []
    products = Product.query.all()
    return render_template('home.html', products=products)

#product_info route
@app.route('/product_info', methods=['GET'])
def product_info():
    product_id = request.args.get('id')

    if product_id:
        product = Product.query.filter_by(id=product_id).first()
        if product:
            return render_template('product_info.html', product=product)
        else:
            return "Product not found", 404
    else:
        return "No product ID provided", 400
     



@app.route('/check_stock', methods=['POST'])

def check_stock():
    if 'bearer' not in session or session['bearer'] != 'paleking':
        return "Hello traveller, only the paleking is allowed to check the stock", 403

    product_id = request.form.get('product_id')
    if not product_id and request.is_json:
        product_id = request.json.get('product_id')

    if not product_id:
        return "No product_id provided", 400

    # Construct XML string from product_id
    xml_data = f"""<?xml version="1.0" encoding="UTF-8"?>
<request>
    <product_id>{product_id}</product_id>
</request>"""

    print("Constructed XML data:", xml_data)

    try:
        parser = ET.XMLParser()
        root = ET.fromstring(xml_data.encode('utf-8'), parser=parser)
        tree = ET.ElementTree(root)
        tree.xinclude()

        print("XML after XInclude processing:", ET.tostring(root, pretty_print=True).decode())

        product_id = root.find('product_id')
        leaf_text = get_leaf_text(product_id).strip()
        product = Product.query.get(leaf_text)
        print("Product ID from XML:", product)

        if product:
            stock_info = f"Stock for Product {product.name} : {product.stock} units left."
        else:
            stock_info = f"Product with ID {leaf_text} not found."

        return stock_info, 200

    except ET.XMLSyntaxError as e:
        print("Parse Error:", e)
        return "Error parsing XML", 400

if __name__ == '__main__':
    app.run(debug=True)