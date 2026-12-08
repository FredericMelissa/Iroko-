package org.xtext.example.mydsl.parser.antlr.internal;

import org.eclipse.xtext.*;
import org.eclipse.xtext.parser.*;
import org.eclipse.xtext.parser.impl.*;
import org.eclipse.emf.ecore.util.EcoreUtil;
import org.eclipse.emf.ecore.EObject;
import org.eclipse.xtext.parser.antlr.AbstractInternalAntlrParser;
import org.eclipse.xtext.parser.antlr.XtextTokenStream;
import org.eclipse.xtext.parser.antlr.XtextTokenStream.HiddenTokens;
import org.eclipse.xtext.parser.antlr.AntlrDatatypeRuleToken;
import org.xtext.example.mydsl.services.MyDslGrammarAccess;



import org.antlr.runtime.*;
import java.util.Stack;
import java.util.List;
import java.util.ArrayList;

@SuppressWarnings("all")
public class InternalMyDslParser extends AbstractInternalAntlrParser {
    public static final String[] tokenNames = new String[] {
        "<invalid>", "<EOR>", "<DOWN>", "<UP>", "RULE_STRING", "RULE_INT", "RULE_ID", "RULE_ML_COMMENT", "RULE_SL_COMMENT", "RULE_WS", "RULE_ANY_OTHER", "'meuble'", "'{'", "'}'", "'piece'", "'longueur'", "'largeur'", "'epaisseur'", "'-'", "'.'"
    };
    public static final int RULE_STRING=4;
    public static final int RULE_SL_COMMENT=8;
    public static final int T__19=19;
    public static final int T__15=15;
    public static final int T__16=16;
    public static final int T__17=17;
    public static final int T__18=18;
    public static final int T__11=11;
    public static final int T__12=12;
    public static final int T__13=13;
    public static final int T__14=14;
    public static final int EOF=-1;
    public static final int RULE_ID=6;
    public static final int RULE_WS=9;
    public static final int RULE_ANY_OTHER=10;
    public static final int RULE_INT=5;
    public static final int RULE_ML_COMMENT=7;

    // delegates
    // delegators


        public InternalMyDslParser(TokenStream input) {
            this(input, new RecognizerSharedState());
        }
        public InternalMyDslParser(TokenStream input, RecognizerSharedState state) {
            super(input, state);
             
        }
        

    public String[] getTokenNames() { return InternalMyDslParser.tokenNames; }
    public String getGrammarFileName() { return "InternalMyDsl.g"; }



     	private MyDslGrammarAccess grammarAccess;

        public InternalMyDslParser(TokenStream input, MyDslGrammarAccess grammarAccess) {
            this(input);
            this.grammarAccess = grammarAccess;
            registerRules(grammarAccess.getGrammar());
        }

        @Override
        protected String getFirstRuleName() {
        	return "Meuble";
       	}

       	@Override
       	protected MyDslGrammarAccess getGrammarAccess() {
       		return grammarAccess;
       	}




    // $ANTLR start "entryRuleMeuble"
    // InternalMyDsl.g:64:1: entryRuleMeuble returns [EObject current=null] : iv_ruleMeuble= ruleMeuble EOF ;
    public final EObject entryRuleMeuble() throws RecognitionException {
        EObject current = null;

        EObject iv_ruleMeuble = null;


        try {
            // InternalMyDsl.g:64:47: (iv_ruleMeuble= ruleMeuble EOF )
            // InternalMyDsl.g:65:2: iv_ruleMeuble= ruleMeuble EOF
            {
             newCompositeNode(grammarAccess.getMeubleRule()); 
            pushFollow(FOLLOW_1);
            iv_ruleMeuble=ruleMeuble();

            state._fsp--;

             current =iv_ruleMeuble; 
            match(input,EOF,FOLLOW_2); 

            }

        }

            catch (RecognitionException re) {
                recover(input,re);
                appendSkippedTokens();
            }
        finally {
        }
        return current;
    }
    // $ANTLR end "entryRuleMeuble"


    // $ANTLR start "ruleMeuble"
    // InternalMyDsl.g:71:1: ruleMeuble returns [EObject current=null] : (otherlv_0= 'meuble' ( (lv_nom_1_0= RULE_STRING ) ) otherlv_2= '{' ( (lv_pieces_3_0= rulePiece ) )+ otherlv_4= '}' ) ;
    public final EObject ruleMeuble() throws RecognitionException {
        EObject current = null;

        Token otherlv_0=null;
        Token lv_nom_1_0=null;
        Token otherlv_2=null;
        Token otherlv_4=null;
        EObject lv_pieces_3_0 = null;



        	enterRule();

        try {
            // InternalMyDsl.g:77:2: ( (otherlv_0= 'meuble' ( (lv_nom_1_0= RULE_STRING ) ) otherlv_2= '{' ( (lv_pieces_3_0= rulePiece ) )+ otherlv_4= '}' ) )
            // InternalMyDsl.g:78:2: (otherlv_0= 'meuble' ( (lv_nom_1_0= RULE_STRING ) ) otherlv_2= '{' ( (lv_pieces_3_0= rulePiece ) )+ otherlv_4= '}' )
            {
            // InternalMyDsl.g:78:2: (otherlv_0= 'meuble' ( (lv_nom_1_0= RULE_STRING ) ) otherlv_2= '{' ( (lv_pieces_3_0= rulePiece ) )+ otherlv_4= '}' )
            // InternalMyDsl.g:79:3: otherlv_0= 'meuble' ( (lv_nom_1_0= RULE_STRING ) ) otherlv_2= '{' ( (lv_pieces_3_0= rulePiece ) )+ otherlv_4= '}'
            {
            otherlv_0=(Token)match(input,11,FOLLOW_3); 

            			newLeafNode(otherlv_0, grammarAccess.getMeubleAccess().getMeubleKeyword_0());
            		
            // InternalMyDsl.g:83:3: ( (lv_nom_1_0= RULE_STRING ) )
            // InternalMyDsl.g:84:4: (lv_nom_1_0= RULE_STRING )
            {
            // InternalMyDsl.g:84:4: (lv_nom_1_0= RULE_STRING )
            // InternalMyDsl.g:85:5: lv_nom_1_0= RULE_STRING
            {
            lv_nom_1_0=(Token)match(input,RULE_STRING,FOLLOW_4); 

            					newLeafNode(lv_nom_1_0, grammarAccess.getMeubleAccess().getNomSTRINGTerminalRuleCall_1_0());
            				

            					if (current==null) {
            						current = createModelElement(grammarAccess.getMeubleRule());
            					}
            					setWithLastConsumed(
            						current,
            						"nom",
            						lv_nom_1_0,
            						"org.eclipse.xtext.common.Terminals.STRING");
            				

            }


            }

            otherlv_2=(Token)match(input,12,FOLLOW_5); 

            			newLeafNode(otherlv_2, grammarAccess.getMeubleAccess().getLeftCurlyBracketKeyword_2());
            		
            // InternalMyDsl.g:105:3: ( (lv_pieces_3_0= rulePiece ) )+
            int cnt1=0;
            loop1:
            do {
                int alt1=2;
                int LA1_0 = input.LA(1);

                if ( (LA1_0==14) ) {
                    alt1=1;
                }


                switch (alt1) {
            	case 1 :
            	    // InternalMyDsl.g:106:4: (lv_pieces_3_0= rulePiece )
            	    {
            	    // InternalMyDsl.g:106:4: (lv_pieces_3_0= rulePiece )
            	    // InternalMyDsl.g:107:5: lv_pieces_3_0= rulePiece
            	    {

            	    					newCompositeNode(grammarAccess.getMeubleAccess().getPiecesPieceParserRuleCall_3_0());
            	    				
            	    pushFollow(FOLLOW_6);
            	    lv_pieces_3_0=rulePiece();

            	    state._fsp--;


            	    					if (current==null) {
            	    						current = createModelElementForParent(grammarAccess.getMeubleRule());
            	    					}
            	    					add(
            	    						current,
            	    						"pieces",
            	    						lv_pieces_3_0,
            	    						"org.xtext.example.mydsl.MyDsl.Piece");
            	    					afterParserOrEnumRuleCall();
            	    				

            	    }


            	    }
            	    break;

            	default :
            	    if ( cnt1 >= 1 ) break loop1;
                        EarlyExitException eee =
                            new EarlyExitException(1, input);
                        throw eee;
                }
                cnt1++;
            } while (true);

            otherlv_4=(Token)match(input,13,FOLLOW_2); 

            			newLeafNode(otherlv_4, grammarAccess.getMeubleAccess().getRightCurlyBracketKeyword_4());
            		

            }


            }


            	leaveRule();

        }

            catch (RecognitionException re) {
                recover(input,re);
                appendSkippedTokens();
            }
        finally {
        }
        return current;
    }
    // $ANTLR end "ruleMeuble"


    // $ANTLR start "entryRulePiece"
    // InternalMyDsl.g:132:1: entryRulePiece returns [EObject current=null] : iv_rulePiece= rulePiece EOF ;
    public final EObject entryRulePiece() throws RecognitionException {
        EObject current = null;

        EObject iv_rulePiece = null;


        try {
            // InternalMyDsl.g:132:46: (iv_rulePiece= rulePiece EOF )
            // InternalMyDsl.g:133:2: iv_rulePiece= rulePiece EOF
            {
             newCompositeNode(grammarAccess.getPieceRule()); 
            pushFollow(FOLLOW_1);
            iv_rulePiece=rulePiece();

            state._fsp--;

             current =iv_rulePiece; 
            match(input,EOF,FOLLOW_2); 

            }

        }

            catch (RecognitionException re) {
                recover(input,re);
                appendSkippedTokens();
            }
        finally {
        }
        return current;
    }
    // $ANTLR end "entryRulePiece"


    // $ANTLR start "rulePiece"
    // InternalMyDsl.g:139:1: rulePiece returns [EObject current=null] : (otherlv_0= 'piece' ( (lv_nom_1_0= RULE_STRING ) ) otherlv_2= 'longueur' ( (lv_longueur_3_0= ruleDimension ) ) otherlv_4= 'largeur' ( (lv_largeur_5_0= ruleDimension ) ) otherlv_6= 'epaisseur' ( (lv_epaisseur_7_0= ruleDimension ) ) ) ;
    public final EObject rulePiece() throws RecognitionException {
        EObject current = null;

        Token otherlv_0=null;
        Token lv_nom_1_0=null;
        Token otherlv_2=null;
        Token otherlv_4=null;
        Token otherlv_6=null;
        AntlrDatatypeRuleToken lv_longueur_3_0 = null;

        AntlrDatatypeRuleToken lv_largeur_5_0 = null;

        AntlrDatatypeRuleToken lv_epaisseur_7_0 = null;



        	enterRule();

        try {
            // InternalMyDsl.g:145:2: ( (otherlv_0= 'piece' ( (lv_nom_1_0= RULE_STRING ) ) otherlv_2= 'longueur' ( (lv_longueur_3_0= ruleDimension ) ) otherlv_4= 'largeur' ( (lv_largeur_5_0= ruleDimension ) ) otherlv_6= 'epaisseur' ( (lv_epaisseur_7_0= ruleDimension ) ) ) )
            // InternalMyDsl.g:146:2: (otherlv_0= 'piece' ( (lv_nom_1_0= RULE_STRING ) ) otherlv_2= 'longueur' ( (lv_longueur_3_0= ruleDimension ) ) otherlv_4= 'largeur' ( (lv_largeur_5_0= ruleDimension ) ) otherlv_6= 'epaisseur' ( (lv_epaisseur_7_0= ruleDimension ) ) )
            {
            // InternalMyDsl.g:146:2: (otherlv_0= 'piece' ( (lv_nom_1_0= RULE_STRING ) ) otherlv_2= 'longueur' ( (lv_longueur_3_0= ruleDimension ) ) otherlv_4= 'largeur' ( (lv_largeur_5_0= ruleDimension ) ) otherlv_6= 'epaisseur' ( (lv_epaisseur_7_0= ruleDimension ) ) )
            // InternalMyDsl.g:147:3: otherlv_0= 'piece' ( (lv_nom_1_0= RULE_STRING ) ) otherlv_2= 'longueur' ( (lv_longueur_3_0= ruleDimension ) ) otherlv_4= 'largeur' ( (lv_largeur_5_0= ruleDimension ) ) otherlv_6= 'epaisseur' ( (lv_epaisseur_7_0= ruleDimension ) )
            {
            otherlv_0=(Token)match(input,14,FOLLOW_3); 

            			newLeafNode(otherlv_0, grammarAccess.getPieceAccess().getPieceKeyword_0());
            		
            // InternalMyDsl.g:151:3: ( (lv_nom_1_0= RULE_STRING ) )
            // InternalMyDsl.g:152:4: (lv_nom_1_0= RULE_STRING )
            {
            // InternalMyDsl.g:152:4: (lv_nom_1_0= RULE_STRING )
            // InternalMyDsl.g:153:5: lv_nom_1_0= RULE_STRING
            {
            lv_nom_1_0=(Token)match(input,RULE_STRING,FOLLOW_7); 

            					newLeafNode(lv_nom_1_0, grammarAccess.getPieceAccess().getNomSTRINGTerminalRuleCall_1_0());
            				

            					if (current==null) {
            						current = createModelElement(grammarAccess.getPieceRule());
            					}
            					setWithLastConsumed(
            						current,
            						"nom",
            						lv_nom_1_0,
            						"org.eclipse.xtext.common.Terminals.STRING");
            				

            }


            }

            otherlv_2=(Token)match(input,15,FOLLOW_8); 

            			newLeafNode(otherlv_2, grammarAccess.getPieceAccess().getLongueurKeyword_2());
            		
            // InternalMyDsl.g:173:3: ( (lv_longueur_3_0= ruleDimension ) )
            // InternalMyDsl.g:174:4: (lv_longueur_3_0= ruleDimension )
            {
            // InternalMyDsl.g:174:4: (lv_longueur_3_0= ruleDimension )
            // InternalMyDsl.g:175:5: lv_longueur_3_0= ruleDimension
            {

            					newCompositeNode(grammarAccess.getPieceAccess().getLongueurDimensionParserRuleCall_3_0());
            				
            pushFollow(FOLLOW_9);
            lv_longueur_3_0=ruleDimension();

            state._fsp--;


            					if (current==null) {
            						current = createModelElementForParent(grammarAccess.getPieceRule());
            					}
            					set(
            						current,
            						"longueur",
            						lv_longueur_3_0,
            						"org.xtext.example.mydsl.MyDsl.Dimension");
            					afterParserOrEnumRuleCall();
            				

            }


            }

            otherlv_4=(Token)match(input,16,FOLLOW_8); 

            			newLeafNode(otherlv_4, grammarAccess.getPieceAccess().getLargeurKeyword_4());
            		
            // InternalMyDsl.g:196:3: ( (lv_largeur_5_0= ruleDimension ) )
            // InternalMyDsl.g:197:4: (lv_largeur_5_0= ruleDimension )
            {
            // InternalMyDsl.g:197:4: (lv_largeur_5_0= ruleDimension )
            // InternalMyDsl.g:198:5: lv_largeur_5_0= ruleDimension
            {

            					newCompositeNode(grammarAccess.getPieceAccess().getLargeurDimensionParserRuleCall_5_0());
            				
            pushFollow(FOLLOW_10);
            lv_largeur_5_0=ruleDimension();

            state._fsp--;


            					if (current==null) {
            						current = createModelElementForParent(grammarAccess.getPieceRule());
            					}
            					set(
            						current,
            						"largeur",
            						lv_largeur_5_0,
            						"org.xtext.example.mydsl.MyDsl.Dimension");
            					afterParserOrEnumRuleCall();
            				

            }


            }

            otherlv_6=(Token)match(input,17,FOLLOW_8); 

            			newLeafNode(otherlv_6, grammarAccess.getPieceAccess().getEpaisseurKeyword_6());
            		
            // InternalMyDsl.g:219:3: ( (lv_epaisseur_7_0= ruleDimension ) )
            // InternalMyDsl.g:220:4: (lv_epaisseur_7_0= ruleDimension )
            {
            // InternalMyDsl.g:220:4: (lv_epaisseur_7_0= ruleDimension )
            // InternalMyDsl.g:221:5: lv_epaisseur_7_0= ruleDimension
            {

            					newCompositeNode(grammarAccess.getPieceAccess().getEpaisseurDimensionParserRuleCall_7_0());
            				
            pushFollow(FOLLOW_2);
            lv_epaisseur_7_0=ruleDimension();

            state._fsp--;


            					if (current==null) {
            						current = createModelElementForParent(grammarAccess.getPieceRule());
            					}
            					set(
            						current,
            						"epaisseur",
            						lv_epaisseur_7_0,
            						"org.xtext.example.mydsl.MyDsl.Dimension");
            					afterParserOrEnumRuleCall();
            				

            }


            }


            }


            }


            	leaveRule();

        }

            catch (RecognitionException re) {
                recover(input,re);
                appendSkippedTokens();
            }
        finally {
        }
        return current;
    }
    // $ANTLR end "rulePiece"


    // $ANTLR start "entryRuleDimension"
    // InternalMyDsl.g:242:1: entryRuleDimension returns [String current=null] : iv_ruleDimension= ruleDimension EOF ;
    public final String entryRuleDimension() throws RecognitionException {
        String current = null;

        AntlrDatatypeRuleToken iv_ruleDimension = null;


        try {
            // InternalMyDsl.g:242:49: (iv_ruleDimension= ruleDimension EOF )
            // InternalMyDsl.g:243:2: iv_ruleDimension= ruleDimension EOF
            {
             newCompositeNode(grammarAccess.getDimensionRule()); 
            pushFollow(FOLLOW_1);
            iv_ruleDimension=ruleDimension();

            state._fsp--;

             current =iv_ruleDimension.getText(); 
            match(input,EOF,FOLLOW_2); 

            }

        }

            catch (RecognitionException re) {
                recover(input,re);
                appendSkippedTokens();
            }
        finally {
        }
        return current;
    }
    // $ANTLR end "entryRuleDimension"


    // $ANTLR start "ruleDimension"
    // InternalMyDsl.g:249:1: ruleDimension returns [AntlrDatatypeRuleToken current=new AntlrDatatypeRuleToken()] : ( (kw= '-' )? this_INT_1= RULE_INT (kw= '.' this_INT_3= RULE_INT )? ) ;
    public final AntlrDatatypeRuleToken ruleDimension() throws RecognitionException {
        AntlrDatatypeRuleToken current = new AntlrDatatypeRuleToken();

        Token kw=null;
        Token this_INT_1=null;
        Token this_INT_3=null;


        	enterRule();

        try {
            // InternalMyDsl.g:255:2: ( ( (kw= '-' )? this_INT_1= RULE_INT (kw= '.' this_INT_3= RULE_INT )? ) )
            // InternalMyDsl.g:256:2: ( (kw= '-' )? this_INT_1= RULE_INT (kw= '.' this_INT_3= RULE_INT )? )
            {
            // InternalMyDsl.g:256:2: ( (kw= '-' )? this_INT_1= RULE_INT (kw= '.' this_INT_3= RULE_INT )? )
            // InternalMyDsl.g:257:3: (kw= '-' )? this_INT_1= RULE_INT (kw= '.' this_INT_3= RULE_INT )?
            {
            // InternalMyDsl.g:257:3: (kw= '-' )?
            int alt2=2;
            int LA2_0 = input.LA(1);

            if ( (LA2_0==18) ) {
                alt2=1;
            }
            switch (alt2) {
                case 1 :
                    // InternalMyDsl.g:258:4: kw= '-'
                    {
                    kw=(Token)match(input,18,FOLLOW_11); 

                    				current.merge(kw);
                    				newLeafNode(kw, grammarAccess.getDimensionAccess().getHyphenMinusKeyword_0());
                    			

                    }
                    break;

            }

            this_INT_1=(Token)match(input,RULE_INT,FOLLOW_12); 

            			current.merge(this_INT_1);
            		

            			newLeafNode(this_INT_1, grammarAccess.getDimensionAccess().getINTTerminalRuleCall_1());
            		
            // InternalMyDsl.g:271:3: (kw= '.' this_INT_3= RULE_INT )?
            int alt3=2;
            int LA3_0 = input.LA(1);

            if ( (LA3_0==19) ) {
                alt3=1;
            }
            switch (alt3) {
                case 1 :
                    // InternalMyDsl.g:272:4: kw= '.' this_INT_3= RULE_INT
                    {
                    kw=(Token)match(input,19,FOLLOW_11); 

                    				current.merge(kw);
                    				newLeafNode(kw, grammarAccess.getDimensionAccess().getFullStopKeyword_2_0());
                    			
                    this_INT_3=(Token)match(input,RULE_INT,FOLLOW_2); 

                    				current.merge(this_INT_3);
                    			

                    				newLeafNode(this_INT_3, grammarAccess.getDimensionAccess().getINTTerminalRuleCall_2_1());
                    			

                    }
                    break;

            }


            }


            }


            	leaveRule();

        }

            catch (RecognitionException re) {
                recover(input,re);
                appendSkippedTokens();
            }
        finally {
        }
        return current;
    }
    // $ANTLR end "ruleDimension"

    // Delegated rules


 

    public static final BitSet FOLLOW_1 = new BitSet(new long[]{0x0000000000000000L});
    public static final BitSet FOLLOW_2 = new BitSet(new long[]{0x0000000000000002L});
    public static final BitSet FOLLOW_3 = new BitSet(new long[]{0x0000000000000010L});
    public static final BitSet FOLLOW_4 = new BitSet(new long[]{0x0000000000001000L});
    public static final BitSet FOLLOW_5 = new BitSet(new long[]{0x0000000000004000L});
    public static final BitSet FOLLOW_6 = new BitSet(new long[]{0x0000000000006000L});
    public static final BitSet FOLLOW_7 = new BitSet(new long[]{0x0000000000008000L});
    public static final BitSet FOLLOW_8 = new BitSet(new long[]{0x0000000000040020L});
    public static final BitSet FOLLOW_9 = new BitSet(new long[]{0x0000000000010000L});
    public static final BitSet FOLLOW_10 = new BitSet(new long[]{0x0000000000020000L});
    public static final BitSet FOLLOW_11 = new BitSet(new long[]{0x0000000000000020L});
    public static final BitSet FOLLOW_12 = new BitSet(new long[]{0x0000000000080002L});

}