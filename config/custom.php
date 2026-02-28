<?php 


return [

	'type_attributes' =>  [

		'text'=> 'Text(Văn bản)', // text
		'textarea'=> 'Textarea(Vùng văn bản)', //
		'date'=> 'Date(Ngày tháng)', //date
		'boolean'=> 'Yes/No',
		'select'=> 'Select(Lựa chọn)',
		'multiselect'=> 'Multiselect(Nhiều lựa chọn)', 
		//'image'=> 'Image (Ảnh)',
		'link'=> 'Link'

	],
	'attribute_type_table' =>  [

		'text'=> '_entity_varchar', // text
		'textarea'=> '_entity_text', //
		'date'=> '_entity_datetime', //date
		'boolean'=> '_entity_int',
		'select'=> '_entity_int',
		'multiselect'=> '_entity_text', 
		//'image'=> 'object_entity_text',
		'link'=> '_entity_text'

	],


	'base_attribute_product'=> [
		'type_product'=>[

			'attribute_code'=> 'type_product',
			'attribute_label'=> 'Kiểu sản phẩm',
			'attribute_type'=> 'select',
			'options'=> [
				

			],
		],



	]


];