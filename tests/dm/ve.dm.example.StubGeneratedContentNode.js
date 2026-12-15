/*!
 * Testing stubs for generated content nodes
 *
 * The 'html' attribute stores the HTML of the source elements, which are
 * grouped by their 'about' attribute. The rendering is the same HTML.
 *
 * @copyright See AUTHORS.txt
 * @license MIT
 */

/**
 * @class
 * @extends ve.dm.LeafNode
 * @mixes ve.dm.GeneratedContentNode
 * @mixes ve.dm.FocusableNode
 *
 * @constructor
 * @param {Object} [element] Reference to element in linear model
 */
ve.dm.example.StubGeneratedContentNode = function VeDmStubGeneratedContentNode() {
	// Parent constructor
	ve.dm.example.StubGeneratedContentNode.super.apply( this, arguments );

	// Mixin constructors
	ve.dm.GeneratedContentNode.call( this );
	ve.dm.FocusableNode.call( this );
};

OO.inheritClass( ve.dm.example.StubGeneratedContentNode, ve.dm.LeafNode );
OO.mixinClass( ve.dm.example.StubGeneratedContentNode, ve.dm.GeneratedContentNode );
OO.mixinClass( ve.dm.example.StubGeneratedContentNode, ve.dm.FocusableNode );

ve.dm.example.StubGeneratedContentNode.static.name = 'stubGeneratedContent';

ve.dm.example.StubGeneratedContentNode.static.matchTagNames = null;

ve.dm.example.StubGeneratedContentNode.static.matchRdfaTypes = [ 've:StubGeneratedContent' ];

ve.dm.example.StubGeneratedContentNode.static.enableAboutGrouping = true;

ve.dm.example.StubGeneratedContentNode.static.toDataElement = function ( domElements ) {
	return {
		type: this.name,
		attributes: { html: domElements.map( ve.getNodeHtml ).join( '' ) }
	};
};

ve.dm.example.StubGeneratedContentNode.static.toDomElements = function ( dataElement, doc ) {
	const wrapper = doc.createElement( 'div' );
	wrapper.innerHTML = dataElement.attributes.html;
	return Array.from( wrapper.childNodes );
};

ve.dm.modelRegistry.register( ve.dm.example.StubGeneratedContentNode );

/**
 * @class
 * @extends ve.dm.example.StubGeneratedContentNode
 *
 * @constructor
 * @param {Object} [element] Reference to element in linear model
 */
ve.dm.example.StubInlineGeneratedContentNode = function VeDmStubInlineGeneratedContentNode() {
	// Parent constructor
	ve.dm.example.StubInlineGeneratedContentNode.super.apply( this, arguments );
};

OO.inheritClass( ve.dm.example.StubInlineGeneratedContentNode, ve.dm.example.StubGeneratedContentNode );

ve.dm.example.StubInlineGeneratedContentNode.static.name = 'stubInlineGeneratedContent';

ve.dm.example.StubInlineGeneratedContentNode.static.isContent = true;

ve.dm.example.StubInlineGeneratedContentNode.static.matchRdfaTypes = [ 've:StubInlineGeneratedContent' ];

ve.dm.modelRegistry.register( ve.dm.example.StubInlineGeneratedContentNode );

/**
 * @class
 * @extends ve.ce.LeafNode
 * @mixes ve.ce.FocusableNode
 * @mixes ve.ce.GeneratedContentNode
 *
 * @constructor
 * @param {ve.dm.example.StubGeneratedContentNode} model
 * @param {Object} [config]
 */
ve.ce.StubGeneratedContentNode = function VeCeStubGeneratedContentNode() {
	// Parent constructor
	ve.ce.StubGeneratedContentNode.super.apply( this, arguments );

	// Mixin constructors
	ve.ce.FocusableNode.call( this );
	ve.ce.GeneratedContentNode.call( this );
};

OO.inheritClass( ve.ce.StubGeneratedContentNode, ve.ce.LeafNode );
OO.mixinClass( ve.ce.StubGeneratedContentNode, ve.ce.FocusableNode );
OO.mixinClass( ve.ce.StubGeneratedContentNode, ve.ce.GeneratedContentNode );

ve.ce.StubGeneratedContentNode.static.name = 'stubGeneratedContent';

/**
 * @inheritdoc
 */
ve.ce.StubGeneratedContentNode.prototype.generateContents = function () {
	return ve.createDeferred().resolve(
		this.model.constructor.static.toDomElements( this.model.element, document )
	).promise();
};

ve.ce.nodeFactory.register( ve.ce.StubGeneratedContentNode );

/**
 * @class
 * @extends ve.ce.StubGeneratedContentNode
 *
 * @constructor
 * @param {ve.dm.example.StubInlineGeneratedContentNode} model
 * @param {Object} [config]
 */
ve.ce.StubInlineGeneratedContentNode = function VeCeStubInlineGeneratedContentNode() {
	// Parent constructor
	ve.ce.StubInlineGeneratedContentNode.super.apply( this, arguments );
};

OO.inheritClass( ve.ce.StubInlineGeneratedContentNode, ve.ce.StubGeneratedContentNode );

ve.ce.StubInlineGeneratedContentNode.static.name = 'stubInlineGeneratedContent';

ve.ce.nodeFactory.register( ve.ce.StubInlineGeneratedContentNode );
