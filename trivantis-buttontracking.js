function ButtonTrackingObj(exp, titleName, cm, frame){
   this.VarTrivBtnTracking = new Variable( 'VarTrivBtnTracking', null, 0, cm, frame, exp, titleName, true );
   this.title = null;
}

ButtonTrackingObj.codeToStateMap =
{
	'N' : 'normalState',
	'O' : 'overState',
	'D' : 'downState',
	'A' : 'disabledState',
	'V' : 'visitedState',
	'S' : 'selectedState'
};
ButtonTrackingObj.stateToCodeMap = {};
for (var key in ButtonTrackingObj.codeToStateMap)
	ButtonTrackingObj.stateToCodeMap[ButtonTrackingObj.codeToStateMap[key]] = key;

ButtonTrackingObj.prototype.InitPageTracking = function ( )
{
	var THIS = this;
	var pageTrackData = this.VarTrivBtnTracking.getValue();
	var bDoInit = true;
	try {
	    if (pageTrackData && pageTrackData.length > 0 && pageTrackData != '~~~null~~~')
	    {
	        var topLevelSplit = pageTrackData.split('#');
	        if (topLevelSplit && topLevelSplit.length > 1)
            {
		        var arrIds = topLevelSplit[0].split(',');
		        var arrStatus = topLevelSplit[1].split(',');
		        for( var i=0; i<arrIds.length; i++ )
		        {
			        var id = parseInt( '0x' + arrIds[i] );
			        var status = arrStatus[i];
			        var node = this.FindNode( this.title, id );
			        if( node )
						node.v = ButtonTrackingObj.codeToStateMap[status] || status;
		        }
    		}
        }
    } catch (e) { }
}

ButtonTrackingObj.prototype.FindNode = function( node, id )
{
	if( node.id == id )
		return node;
	
	var match = null;
	if( typeof( node.c ) != 'undefined' ){
		for( var i=0; i<node.c.length; i++ ){
			match = this.FindNode( node.c[i], id );
			if( match != null )
				break;
		}
	}
	
	return match;
}

ButtonTrackingObj.prototype.InternalGetRangeStatus = function( node )
{
	if( node == null )
		return -1;
		
	if( typeof(node.c) == 'undefined' )
	{
		return node.v;
	}
	else
	{
		return 'normalState';
	}
}


ButtonTrackingObj.prototype.GetRangeStatus = function( id, bInit )
{
	var status = -1;
	if ( bInit ) 
		this.InitPageTracking();
	
	status = this.InternalGetRangeStatus( this.FindNode( this.title, id ) );

	return status;
}


ButtonTrackingObj.prototype.InternalSetRangeStatus=function( node, status )
{
	if( node == null )
		return;
	node.v = status;
	if( status == 0 && typeof(node.c)!='undefined')
	{
		for( var i=0; i<node.c.length; i++ )
			this.InternalSetRangeStatus( node.c[i], status ); 
	}
}

ButtonTrackingObj.prototype.SetRangeStatus = function( id, status /*0 or 1 or 2*/)
{
	this.InternalSetRangeStatus( this.FindNode(this.title, id), status );
	
	this.SavePageTracking();
}

ButtonTrackingObj.prototype.IterateTree = function( func )
{
	var stack = [];
	stack.push( this.title );
	var i = 0;
	while( stack.length > 0 )
	{
		var node = stack.shift();
		
		if( typeof(node.c) != 'undefined' )
			stack = node.c.concat(stack);
			
		//do the thing
		func( node, i, stack );
		i++;
	}	
}

ButtonTrackingObj.prototype.SavePageTracking = function()
{
	var fnIsSaveState = window.ObjButton && ObjButton.isSaveState || function () { return false; };
	var hexString = '';
	var arrayIds = [];
	var arrayStatus= [];
	
	this.IterateTree(function(node, i, stack){
		if (fnIsSaveState(node.v))
		{
			arrayIds.push(node.id);
			arrayStatus.push(node.v);
		}
	});
	
	for( var i=0; i<arrayIds.length; i++ )
		hexString += (i > 0 ? ',' : '') + arrayIds[i].toString(16);

	hexString += (arrayIds.length > 0 ? '#' : '');
	
	for (var i = 0; i < arrayStatus.length; i++)
		hexString += (i > 0 ? ',' : '') + (ButtonTrackingObj.stateToCodeMap[arrayStatus[i]] || arrayStatus[i]);

	//LD-8267 - Added a condition to avoid tracking null/empty data unnecessarily
	if (hexString.length > 0 || (myTop.suspendDataCache && myTop.suspendDataCache.indexOf('VarTrivBtnTracking') >= 0) || !this.VarTrivBtnTracking.bSCORM)
		this.VarTrivBtnTracking.set(hexString);
}

var trivBtnTracking = new ButtonTrackingObj(365,'ship_propellers', 0, null);
trivBtnTracking.title={id:1,v:0,c:[{id:1774,v:'normalState'},{id:1802,v:'normalState'},{id:1804,v:'normalState'},{id:1777,v:'normalState'},{id:18,v:'normalState'},{id:27,v:'normalState'},{id:29,v:'normalState'},{id:39,v:'normalState'},{id:41,v:'normalState'},{id:48,v:'normalState'},{id:51,v:'normalState'},{id:54,v:'normalState'},{id:57,v:'normalState'},{id:60,v:'normalState'},{id:63,v:'normalState'},{id:66,v:'normalState'},{id:69,v:'normalState'},{id:93,v:'normalState'},{id:95,v:'normalState'},{id:97,v:'normalState'},{id:100,v:'normalState'},{id:102,v:'normalState'},{id:104,v:'normalState'},{id:107,v:'normalState'},{id:109,v:'normalState'},{id:111,v:'normalState'},{id:114,v:'normalState'},{id:116,v:'normalState'},{id:134,v:'normalState'},{id:136,v:'normalState'},{id:138,v:'normalState'},{id:141,v:'normalState'},{id:143,v:'normalState'},{id:145,v:'normalState'},{id:148,v:'normalState'},{id:150,v:'normalState'},{id:166,v:'normalState'},{id:168,v:'normalState'},{id:170,v:'normalState'},{id:173,v:'normalState'},{id:175,v:'normalState'},{id:177,v:'normalState'},{id:180,v:'normalState'},{id:182,v:'normalState'},{id:220,v:'normalState'},{id:222,v:'normalState'},{id:224,v:'normalState'},{id:227,v:'normalState'},{id:229,v:'normalState'},{id:231,v:'normalState'},{id:234,v:'normalState'},{id:236,v:'normalState'},{id:260,v:'normalState'},{id:262,v:'normalState'},{id:264,v:'normalState'},{id:267,v:'normalState'},{id:269,v:'normalState'},{id:271,v:'normalState'},{id:274,v:'normalState'},{id:276,v:'normalState'},{id:278,v:'normalState'},{id:281,v:'normalState'},{id:283,v:'normalState'},{id:303,v:'normalState'},{id:305,v:'normalState'},{id:307,v:'normalState'},{id:310,v:'normalState'},{id:312,v:'normalState'},{id:314,v:'normalState'},{id:317,v:'normalState'},{id:319,v:'normalState'},{id:325,v:'normalState'},{id:327,v:'normalState'},{id:329,v:'normalState'},{id:335,v:'normalState'},{id:337,v:'normalState'},{id:339,v:'normalState'},{id:346,v:'normalState'},{id:348,v:'normalState'},{id:350,v:'normalState'},{id:1789,v:'normalState'},{id:1791,v:'normalState'},{id:1793,v:'normalState'},{id:1784,v:'normalState'},{id:1786,v:'normalState'}]};
