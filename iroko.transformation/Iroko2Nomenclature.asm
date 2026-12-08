<?xml version = '1.0' encoding = 'ISO-8859-1' ?>
<asm version="1.0" name="0">
	<cp>
		<constant value="Iroko2Nomenclature"/>
		<constant value="links"/>
		<constant value="NTransientLinkSet;"/>
		<constant value="col"/>
		<constant value="J"/>
		<constant value="main"/>
		<constant value="A"/>
		<constant value="OclParametrizedType"/>
		<constant value="#native"/>
		<constant value="Collection"/>
		<constant value="J.setName(S):V"/>
		<constant value="OclSimpleType"/>
		<constant value="OclAny"/>
		<constant value="J.setElementType(J):V"/>
		<constant value="Piece"/>
		<constant value="Iroko"/>
		<constant value="volume"/>
		<constant value="__initvolume"/>
		<constant value="J.registerHelperAttribute(SS):V"/>
		<constant value="TransientLinkSet"/>
		<constant value="A.__matcher__():V"/>
		<constant value="A.__exec__():V"/>
		<constant value="7:16-7:27"/>
		<constant value="self"/>
		<constant value="__resolve__"/>
		<constant value="1"/>
		<constant value="J.oclIsKindOf(J):B"/>
		<constant value="18"/>
		<constant value="NTransientLinkSet;.getLinkBySourceElement(S):QNTransientLink;"/>
		<constant value="J.oclIsUndefined():B"/>
		<constant value="15"/>
		<constant value="NTransientLink;.getTargetFromSource(J):J"/>
		<constant value="17"/>
		<constant value="30"/>
		<constant value="Sequence"/>
		<constant value="2"/>
		<constant value="A.__resolve__(J):J"/>
		<constant value="QJ.including(J):QJ"/>
		<constant value="QJ.flatten():QJ"/>
		<constant value="e"/>
		<constant value="value"/>
		<constant value="resolveTemp"/>
		<constant value="S"/>
		<constant value="NTransientLink;.getNamedTargetFromSource(JS):J"/>
		<constant value="name"/>
		<constant value="__matcher__"/>
		<constant value="A.__matchMeuble2Nomenclature():V"/>
		<constant value="A.__matchPiece2Ligne():V"/>
		<constant value="__exec__"/>
		<constant value="Meuble2Nomenclature"/>
		<constant value="NTransientLinkSet;.getLinksByRule(S):QNTransientLink;"/>
		<constant value="A.__applyMeuble2Nomenclature(NTransientLink;):V"/>
		<constant value="Piece2Ligne"/>
		<constant value="A.__applyPiece2Ligne(NTransientLink;):V"/>
		<constant value="MIroko!Piece;"/>
		<constant value="0"/>
		<constant value="longueur"/>
		<constant value="largeur"/>
		<constant value="J.*(J):J"/>
		<constant value="epaisseur"/>
		<constant value="8:2-8:6"/>
		<constant value="8:2-8:15"/>
		<constant value="8:18-8:22"/>
		<constant value="8:18-8:30"/>
		<constant value="8:2-8:30"/>
		<constant value="8:33-8:37"/>
		<constant value="8:33-8:47"/>
		<constant value="8:2-8:47"/>
		<constant value="__matchMeuble2Nomenclature"/>
		<constant value="Meuble"/>
		<constant value="IN"/>
		<constant value="MMOF!Classifier;.allInstancesFrom(S):QJ"/>
		<constant value="TransientLink"/>
		<constant value="NTransientLink;.setRule(MATL!Rule;):V"/>
		<constant value="m"/>
		<constant value="NTransientLink;.addSourceElement(SJ):V"/>
		<constant value="n"/>
		<constant value="Nomenclature"/>
		<constant value="NTransientLink;.addTargetElement(SJ):V"/>
		<constant value="NTransientLinkSet;.addLink2(NTransientLink;B):V"/>
		<constant value="13:5-16:3"/>
		<constant value="__applyMeuble2Nomenclature"/>
		<constant value="NTransientLink;"/>
		<constant value="NTransientLink;.getSourceElement(S):J"/>
		<constant value="NTransientLink;.getTargetElement(S):J"/>
		<constant value="3"/>
		<constant value="nom"/>
		<constant value="titre"/>
		<constant value="pieces"/>
		<constant value="lignes"/>
		<constant value="14:12-14:13"/>
		<constant value="14:12-14:17"/>
		<constant value="14:3-14:17"/>
		<constant value="15:13-15:14"/>
		<constant value="15:13-15:21"/>
		<constant value="15:3-15:21"/>
		<constant value="link"/>
		<constant value="__matchPiece2Ligne"/>
		<constant value="p"/>
		<constant value="l"/>
		<constant value="Ligne"/>
		<constant value="22:5-28:3"/>
		<constant value="__applyPiece2Ligne"/>
		<constant value="designation"/>
		<constant value="23:18-23:19"/>
		<constant value="23:18-23:23"/>
		<constant value="23:3-23:23"/>
		<constant value="24:15-24:16"/>
		<constant value="24:15-24:25"/>
		<constant value="24:3-24:25"/>
		<constant value="25:14-25:15"/>
		<constant value="25:14-25:23"/>
		<constant value="25:3-25:23"/>
		<constant value="26:16-26:17"/>
		<constant value="26:16-26:27"/>
		<constant value="26:3-26:27"/>
		<constant value="27:13-27:14"/>
		<constant value="27:13-27:21"/>
		<constant value="27:3-27:21"/>
	</cp>
	<field name="1" type="2"/>
	<field name="3" type="4"/>
	<operation name="5">
		<context type="6"/>
		<parameters>
		</parameters>
		<code>
			<getasm/>
			<push arg="7"/>
			<push arg="8"/>
			<new/>
			<dup/>
			<push arg="9"/>
			<pcall arg="10"/>
			<dup/>
			<push arg="11"/>
			<push arg="8"/>
			<new/>
			<dup/>
			<push arg="12"/>
			<pcall arg="10"/>
			<pcall arg="13"/>
			<set arg="3"/>
			<push arg="14"/>
			<push arg="15"/>
			<findme/>
			<push arg="16"/>
			<push arg="17"/>
			<pcall arg="18"/>
			<getasm/>
			<push arg="19"/>
			<push arg="8"/>
			<new/>
			<set arg="1"/>
			<getasm/>
			<pcall arg="20"/>
			<getasm/>
			<pcall arg="21"/>
		</code>
		<linenumbertable>
			<lne id="22" begin="16" end="18"/>
		</linenumbertable>
		<localvariabletable>
			<lve slot="0" name="23" begin="0" end="30"/>
		</localvariabletable>
	</operation>
	<operation name="24">
		<context type="6"/>
		<parameters>
			<parameter name="25" type="4"/>
		</parameters>
		<code>
			<load arg="25"/>
			<getasm/>
			<get arg="3"/>
			<call arg="26"/>
			<if arg="27"/>
			<getasm/>
			<get arg="1"/>
			<load arg="25"/>
			<call arg="28"/>
			<dup/>
			<call arg="29"/>
			<if arg="30"/>
			<load arg="25"/>
			<call arg="31"/>
			<goto arg="32"/>
			<pop/>
			<load arg="25"/>
			<goto arg="33"/>
			<push arg="34"/>
			<push arg="8"/>
			<new/>
			<load arg="25"/>
			<iterate/>
			<store arg="35"/>
			<getasm/>
			<load arg="35"/>
			<call arg="36"/>
			<call arg="37"/>
			<enditerate/>
			<call arg="38"/>
		</code>
		<linenumbertable>
		</linenumbertable>
		<localvariabletable>
			<lve slot="2" name="39" begin="23" end="27"/>
			<lve slot="0" name="23" begin="0" end="29"/>
			<lve slot="1" name="40" begin="0" end="29"/>
		</localvariabletable>
	</operation>
	<operation name="41">
		<context type="6"/>
		<parameters>
			<parameter name="25" type="4"/>
			<parameter name="35" type="42"/>
		</parameters>
		<code>
			<getasm/>
			<get arg="1"/>
			<load arg="25"/>
			<call arg="28"/>
			<load arg="25"/>
			<load arg="35"/>
			<call arg="43"/>
		</code>
		<linenumbertable>
		</linenumbertable>
		<localvariabletable>
			<lve slot="0" name="23" begin="0" end="6"/>
			<lve slot="1" name="40" begin="0" end="6"/>
			<lve slot="2" name="44" begin="0" end="6"/>
		</localvariabletable>
	</operation>
	<operation name="45">
		<context type="6"/>
		<parameters>
		</parameters>
		<code>
			<getasm/>
			<pcall arg="46"/>
			<getasm/>
			<pcall arg="47"/>
		</code>
		<linenumbertable>
		</linenumbertable>
		<localvariabletable>
			<lve slot="0" name="23" begin="0" end="3"/>
		</localvariabletable>
	</operation>
	<operation name="48">
		<context type="6"/>
		<parameters>
		</parameters>
		<code>
			<getasm/>
			<get arg="1"/>
			<push arg="49"/>
			<call arg="50"/>
			<iterate/>
			<store arg="25"/>
			<getasm/>
			<load arg="25"/>
			<pcall arg="51"/>
			<enditerate/>
			<getasm/>
			<get arg="1"/>
			<push arg="52"/>
			<call arg="50"/>
			<iterate/>
			<store arg="25"/>
			<getasm/>
			<load arg="25"/>
			<pcall arg="53"/>
			<enditerate/>
		</code>
		<linenumbertable>
		</linenumbertable>
		<localvariabletable>
			<lve slot="1" name="39" begin="5" end="8"/>
			<lve slot="1" name="39" begin="15" end="18"/>
			<lve slot="0" name="23" begin="0" end="19"/>
		</localvariabletable>
	</operation>
	<operation name="17">
		<context type="54"/>
		<parameters>
		</parameters>
		<code>
			<load arg="55"/>
			<get arg="56"/>
			<load arg="55"/>
			<get arg="57"/>
			<call arg="58"/>
			<load arg="55"/>
			<get arg="59"/>
			<call arg="58"/>
		</code>
		<linenumbertable>
			<lne id="60" begin="0" end="0"/>
			<lne id="61" begin="0" end="1"/>
			<lne id="62" begin="2" end="2"/>
			<lne id="63" begin="2" end="3"/>
			<lne id="64" begin="0" end="4"/>
			<lne id="65" begin="5" end="5"/>
			<lne id="66" begin="5" end="6"/>
			<lne id="67" begin="0" end="7"/>
		</linenumbertable>
		<localvariabletable>
			<lve slot="0" name="23" begin="0" end="7"/>
		</localvariabletable>
	</operation>
	<operation name="68">
		<context type="6"/>
		<parameters>
		</parameters>
		<code>
			<push arg="69"/>
			<push arg="15"/>
			<findme/>
			<push arg="70"/>
			<call arg="71"/>
			<iterate/>
			<store arg="25"/>
			<getasm/>
			<get arg="1"/>
			<push arg="72"/>
			<push arg="8"/>
			<new/>
			<dup/>
			<push arg="49"/>
			<pcall arg="73"/>
			<dup/>
			<push arg="74"/>
			<load arg="25"/>
			<pcall arg="75"/>
			<dup/>
			<push arg="76"/>
			<push arg="77"/>
			<push arg="77"/>
			<new/>
			<pcall arg="78"/>
			<pusht/>
			<pcall arg="79"/>
			<enditerate/>
		</code>
		<linenumbertable>
			<lne id="80" begin="19" end="24"/>
		</linenumbertable>
		<localvariabletable>
			<lve slot="1" name="74" begin="6" end="26"/>
			<lve slot="0" name="23" begin="0" end="27"/>
		</localvariabletable>
	</operation>
	<operation name="81">
		<context type="6"/>
		<parameters>
			<parameter name="25" type="82"/>
		</parameters>
		<code>
			<load arg="25"/>
			<push arg="74"/>
			<call arg="83"/>
			<store arg="35"/>
			<load arg="25"/>
			<push arg="76"/>
			<call arg="84"/>
			<store arg="85"/>
			<load arg="85"/>
			<dup/>
			<getasm/>
			<load arg="35"/>
			<get arg="86"/>
			<call arg="36"/>
			<set arg="87"/>
			<dup/>
			<getasm/>
			<load arg="35"/>
			<get arg="88"/>
			<call arg="36"/>
			<set arg="89"/>
			<pop/>
		</code>
		<linenumbertable>
			<lne id="90" begin="11" end="11"/>
			<lne id="91" begin="11" end="12"/>
			<lne id="92" begin="9" end="14"/>
			<lne id="93" begin="17" end="17"/>
			<lne id="94" begin="17" end="18"/>
			<lne id="95" begin="15" end="20"/>
			<lne id="80" begin="8" end="21"/>
		</linenumbertable>
		<localvariabletable>
			<lve slot="3" name="76" begin="7" end="21"/>
			<lve slot="2" name="74" begin="3" end="21"/>
			<lve slot="0" name="23" begin="0" end="21"/>
			<lve slot="1" name="96" begin="0" end="21"/>
		</localvariabletable>
	</operation>
	<operation name="97">
		<context type="6"/>
		<parameters>
		</parameters>
		<code>
			<push arg="14"/>
			<push arg="15"/>
			<findme/>
			<push arg="70"/>
			<call arg="71"/>
			<iterate/>
			<store arg="25"/>
			<getasm/>
			<get arg="1"/>
			<push arg="72"/>
			<push arg="8"/>
			<new/>
			<dup/>
			<push arg="52"/>
			<pcall arg="73"/>
			<dup/>
			<push arg="98"/>
			<load arg="25"/>
			<pcall arg="75"/>
			<dup/>
			<push arg="99"/>
			<push arg="100"/>
			<push arg="77"/>
			<new/>
			<pcall arg="78"/>
			<pusht/>
			<pcall arg="79"/>
			<enditerate/>
		</code>
		<linenumbertable>
			<lne id="101" begin="19" end="24"/>
		</linenumbertable>
		<localvariabletable>
			<lve slot="1" name="98" begin="6" end="26"/>
			<lve slot="0" name="23" begin="0" end="27"/>
		</localvariabletable>
	</operation>
	<operation name="102">
		<context type="6"/>
		<parameters>
			<parameter name="25" type="82"/>
		</parameters>
		<code>
			<load arg="25"/>
			<push arg="98"/>
			<call arg="83"/>
			<store arg="35"/>
			<load arg="25"/>
			<push arg="99"/>
			<call arg="84"/>
			<store arg="85"/>
			<load arg="85"/>
			<dup/>
			<getasm/>
			<load arg="35"/>
			<get arg="86"/>
			<call arg="36"/>
			<set arg="103"/>
			<dup/>
			<getasm/>
			<load arg="35"/>
			<get arg="56"/>
			<call arg="36"/>
			<set arg="56"/>
			<dup/>
			<getasm/>
			<load arg="35"/>
			<get arg="57"/>
			<call arg="36"/>
			<set arg="57"/>
			<dup/>
			<getasm/>
			<load arg="35"/>
			<get arg="59"/>
			<call arg="36"/>
			<set arg="59"/>
			<dup/>
			<getasm/>
			<load arg="35"/>
			<get arg="16"/>
			<call arg="36"/>
			<set arg="16"/>
			<pop/>
		</code>
		<linenumbertable>
			<lne id="104" begin="11" end="11"/>
			<lne id="105" begin="11" end="12"/>
			<lne id="106" begin="9" end="14"/>
			<lne id="107" begin="17" end="17"/>
			<lne id="108" begin="17" end="18"/>
			<lne id="109" begin="15" end="20"/>
			<lne id="110" begin="23" end="23"/>
			<lne id="111" begin="23" end="24"/>
			<lne id="112" begin="21" end="26"/>
			<lne id="113" begin="29" end="29"/>
			<lne id="114" begin="29" end="30"/>
			<lne id="115" begin="27" end="32"/>
			<lne id="116" begin="35" end="35"/>
			<lne id="117" begin="35" end="36"/>
			<lne id="118" begin="33" end="38"/>
			<lne id="101" begin="8" end="39"/>
		</linenumbertable>
		<localvariabletable>
			<lve slot="3" name="99" begin="7" end="39"/>
			<lve slot="2" name="98" begin="3" end="39"/>
			<lve slot="0" name="23" begin="0" end="39"/>
			<lve slot="1" name="96" begin="0" end="39"/>
		</localvariabletable>
	</operation>
</asm>
