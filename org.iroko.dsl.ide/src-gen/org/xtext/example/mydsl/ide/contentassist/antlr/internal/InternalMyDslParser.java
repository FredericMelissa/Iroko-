package org.xtext.example.mydsl.ide.contentassist.antlr.internal;

import java.io.InputStream;
import org.eclipse.xtext.*;
import org.eclipse.xtext.parser.*;
import org.eclipse.xtext.parser.impl.*;
import org.eclipse.emf.ecore.util.EcoreUtil;
import org.eclipse.emf.ecore.EObject;
import org.eclipse.xtext.parser.antlr.XtextTokenStream;
import org.eclipse.xtext.parser.antlr.XtextTokenStream.HiddenTokens;
import org.eclipse.xtext.ide.editor.contentassist.antlr.internal.AbstractInternalContentAssistParser;
import org.eclipse.xtext.ide.editor.contentassist.antlr.internal.DFA;
import org.xtext.example.mydsl.services.MyDslGrammarAccess;



import org.antlr.runtime.*;
import java.util.Stack;
import java.util.List;
import java.util.ArrayList;

@SuppressWarnings("all")
public class InternalMyDslParser extends AbstractInternalContentAssistParser {
    public static final String[] tokenNames = new String[] {
        "<invalid>", "<EOR>", "<DOWN>", "<UP>", "RULE_INT", "RULE_STRING", "RULE_ID", "RULE_ML_COMMENT", "RULE_SL_COMMENT", "RULE_WS", "RULE_ANY_OTHER", "'meuble'", "'{'", "'}'", "'piece'", "'longueur'", "'largeur'", "'epaisseur'", "'-'", "'.'"
    };
    public static final int RULE_STRING=5;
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
    public static final int RULE_INT=4;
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

    	public void setGrammarAccess(MyDslGrammarAccess grammarAccess) {
    		this.grammarAccess = grammarAccess;
    	}

    	@Override
    	protected Grammar getGrammar() {
    		return grammarAccess.getGrammar();
    	}

    	@Override
    	protected String getValueForTokenName(String tokenName) {
    		return tokenName;
    	}



    // $ANTLR start "entryRuleMeuble"
    // InternalMyDsl.g:53:1: entryRuleMeuble : ruleMeuble EOF ;
    public final void entryRuleMeuble() throws RecognitionException {
        try {
            // InternalMyDsl.g:54:1: ( ruleMeuble EOF )
            // InternalMyDsl.g:55:1: ruleMeuble EOF
            {
             before(grammarAccess.getMeubleRule()); 
            pushFollow(FOLLOW_1);
            ruleMeuble();

            state._fsp--;

             after(grammarAccess.getMeubleRule()); 
            match(input,EOF,FOLLOW_2); 

            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {
        }
        return ;
    }
    // $ANTLR end "entryRuleMeuble"


    // $ANTLR start "ruleMeuble"
    // InternalMyDsl.g:62:1: ruleMeuble : ( ( rule__Meuble__Group__0 ) ) ;
    public final void ruleMeuble() throws RecognitionException {

        		int stackSize = keepStackSize();
        	
        try {
            // InternalMyDsl.g:66:2: ( ( ( rule__Meuble__Group__0 ) ) )
            // InternalMyDsl.g:67:2: ( ( rule__Meuble__Group__0 ) )
            {
            // InternalMyDsl.g:67:2: ( ( rule__Meuble__Group__0 ) )
            // InternalMyDsl.g:68:3: ( rule__Meuble__Group__0 )
            {
             before(grammarAccess.getMeubleAccess().getGroup()); 
            // InternalMyDsl.g:69:3: ( rule__Meuble__Group__0 )
            // InternalMyDsl.g:69:4: rule__Meuble__Group__0
            {
            pushFollow(FOLLOW_2);
            rule__Meuble__Group__0();

            state._fsp--;


            }

             after(grammarAccess.getMeubleAccess().getGroup()); 

            }


            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {

            	restoreStackSize(stackSize);

        }
        return ;
    }
    // $ANTLR end "ruleMeuble"


    // $ANTLR start "entryRulePiece"
    // InternalMyDsl.g:78:1: entryRulePiece : rulePiece EOF ;
    public final void entryRulePiece() throws RecognitionException {
        try {
            // InternalMyDsl.g:79:1: ( rulePiece EOF )
            // InternalMyDsl.g:80:1: rulePiece EOF
            {
             before(grammarAccess.getPieceRule()); 
            pushFollow(FOLLOW_1);
            rulePiece();

            state._fsp--;

             after(grammarAccess.getPieceRule()); 
            match(input,EOF,FOLLOW_2); 

            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {
        }
        return ;
    }
    // $ANTLR end "entryRulePiece"


    // $ANTLR start "rulePiece"
    // InternalMyDsl.g:87:1: rulePiece : ( ( rule__Piece__Group__0 ) ) ;
    public final void rulePiece() throws RecognitionException {

        		int stackSize = keepStackSize();
        	
        try {
            // InternalMyDsl.g:91:2: ( ( ( rule__Piece__Group__0 ) ) )
            // InternalMyDsl.g:92:2: ( ( rule__Piece__Group__0 ) )
            {
            // InternalMyDsl.g:92:2: ( ( rule__Piece__Group__0 ) )
            // InternalMyDsl.g:93:3: ( rule__Piece__Group__0 )
            {
             before(grammarAccess.getPieceAccess().getGroup()); 
            // InternalMyDsl.g:94:3: ( rule__Piece__Group__0 )
            // InternalMyDsl.g:94:4: rule__Piece__Group__0
            {
            pushFollow(FOLLOW_2);
            rule__Piece__Group__0();

            state._fsp--;


            }

             after(grammarAccess.getPieceAccess().getGroup()); 

            }


            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {

            	restoreStackSize(stackSize);

        }
        return ;
    }
    // $ANTLR end "rulePiece"


    // $ANTLR start "entryRuleDimension"
    // InternalMyDsl.g:103:1: entryRuleDimension : ruleDimension EOF ;
    public final void entryRuleDimension() throws RecognitionException {
        try {
            // InternalMyDsl.g:104:1: ( ruleDimension EOF )
            // InternalMyDsl.g:105:1: ruleDimension EOF
            {
             before(grammarAccess.getDimensionRule()); 
            pushFollow(FOLLOW_1);
            ruleDimension();

            state._fsp--;

             after(grammarAccess.getDimensionRule()); 
            match(input,EOF,FOLLOW_2); 

            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {
        }
        return ;
    }
    // $ANTLR end "entryRuleDimension"


    // $ANTLR start "ruleDimension"
    // InternalMyDsl.g:112:1: ruleDimension : ( ( rule__Dimension__Group__0 ) ) ;
    public final void ruleDimension() throws RecognitionException {

        		int stackSize = keepStackSize();
        	
        try {
            // InternalMyDsl.g:116:2: ( ( ( rule__Dimension__Group__0 ) ) )
            // InternalMyDsl.g:117:2: ( ( rule__Dimension__Group__0 ) )
            {
            // InternalMyDsl.g:117:2: ( ( rule__Dimension__Group__0 ) )
            // InternalMyDsl.g:118:3: ( rule__Dimension__Group__0 )
            {
             before(grammarAccess.getDimensionAccess().getGroup()); 
            // InternalMyDsl.g:119:3: ( rule__Dimension__Group__0 )
            // InternalMyDsl.g:119:4: rule__Dimension__Group__0
            {
            pushFollow(FOLLOW_2);
            rule__Dimension__Group__0();

            state._fsp--;


            }

             after(grammarAccess.getDimensionAccess().getGroup()); 

            }


            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {

            	restoreStackSize(stackSize);

        }
        return ;
    }
    // $ANTLR end "ruleDimension"


    // $ANTLR start "rule__Meuble__Group__0"
    // InternalMyDsl.g:127:1: rule__Meuble__Group__0 : rule__Meuble__Group__0__Impl rule__Meuble__Group__1 ;
    public final void rule__Meuble__Group__0() throws RecognitionException {

        		int stackSize = keepStackSize();
        	
        try {
            // InternalMyDsl.g:131:1: ( rule__Meuble__Group__0__Impl rule__Meuble__Group__1 )
            // InternalMyDsl.g:132:2: rule__Meuble__Group__0__Impl rule__Meuble__Group__1
            {
            pushFollow(FOLLOW_3);
            rule__Meuble__Group__0__Impl();

            state._fsp--;

            pushFollow(FOLLOW_2);
            rule__Meuble__Group__1();

            state._fsp--;


            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {

            	restoreStackSize(stackSize);

        }
        return ;
    }
    // $ANTLR end "rule__Meuble__Group__0"


    // $ANTLR start "rule__Meuble__Group__0__Impl"
    // InternalMyDsl.g:139:1: rule__Meuble__Group__0__Impl : ( 'meuble' ) ;
    public final void rule__Meuble__Group__0__Impl() throws RecognitionException {

        		int stackSize = keepStackSize();
        	
        try {
            // InternalMyDsl.g:143:1: ( ( 'meuble' ) )
            // InternalMyDsl.g:144:1: ( 'meuble' )
            {
            // InternalMyDsl.g:144:1: ( 'meuble' )
            // InternalMyDsl.g:145:2: 'meuble'
            {
             before(grammarAccess.getMeubleAccess().getMeubleKeyword_0()); 
            match(input,11,FOLLOW_2); 
             after(grammarAccess.getMeubleAccess().getMeubleKeyword_0()); 

            }


            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {

            	restoreStackSize(stackSize);

        }
        return ;
    }
    // $ANTLR end "rule__Meuble__Group__0__Impl"


    // $ANTLR start "rule__Meuble__Group__1"
    // InternalMyDsl.g:154:1: rule__Meuble__Group__1 : rule__Meuble__Group__1__Impl rule__Meuble__Group__2 ;
    public final void rule__Meuble__Group__1() throws RecognitionException {

        		int stackSize = keepStackSize();
        	
        try {
            // InternalMyDsl.g:158:1: ( rule__Meuble__Group__1__Impl rule__Meuble__Group__2 )
            // InternalMyDsl.g:159:2: rule__Meuble__Group__1__Impl rule__Meuble__Group__2
            {
            pushFollow(FOLLOW_4);
            rule__Meuble__Group__1__Impl();

            state._fsp--;

            pushFollow(FOLLOW_2);
            rule__Meuble__Group__2();

            state._fsp--;


            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {

            	restoreStackSize(stackSize);

        }
        return ;
    }
    // $ANTLR end "rule__Meuble__Group__1"


    // $ANTLR start "rule__Meuble__Group__1__Impl"
    // InternalMyDsl.g:166:1: rule__Meuble__Group__1__Impl : ( ( rule__Meuble__NomAssignment_1 ) ) ;
    public final void rule__Meuble__Group__1__Impl() throws RecognitionException {

        		int stackSize = keepStackSize();
        	
        try {
            // InternalMyDsl.g:170:1: ( ( ( rule__Meuble__NomAssignment_1 ) ) )
            // InternalMyDsl.g:171:1: ( ( rule__Meuble__NomAssignment_1 ) )
            {
            // InternalMyDsl.g:171:1: ( ( rule__Meuble__NomAssignment_1 ) )
            // InternalMyDsl.g:172:2: ( rule__Meuble__NomAssignment_1 )
            {
             before(grammarAccess.getMeubleAccess().getNomAssignment_1()); 
            // InternalMyDsl.g:173:2: ( rule__Meuble__NomAssignment_1 )
            // InternalMyDsl.g:173:3: rule__Meuble__NomAssignment_1
            {
            pushFollow(FOLLOW_2);
            rule__Meuble__NomAssignment_1();

            state._fsp--;


            }

             after(grammarAccess.getMeubleAccess().getNomAssignment_1()); 

            }


            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {

            	restoreStackSize(stackSize);

        }
        return ;
    }
    // $ANTLR end "rule__Meuble__Group__1__Impl"


    // $ANTLR start "rule__Meuble__Group__2"
    // InternalMyDsl.g:181:1: rule__Meuble__Group__2 : rule__Meuble__Group__2__Impl rule__Meuble__Group__3 ;
    public final void rule__Meuble__Group__2() throws RecognitionException {

        		int stackSize = keepStackSize();
        	
        try {
            // InternalMyDsl.g:185:1: ( rule__Meuble__Group__2__Impl rule__Meuble__Group__3 )
            // InternalMyDsl.g:186:2: rule__Meuble__Group__2__Impl rule__Meuble__Group__3
            {
            pushFollow(FOLLOW_5);
            rule__Meuble__Group__2__Impl();

            state._fsp--;

            pushFollow(FOLLOW_2);
            rule__Meuble__Group__3();

            state._fsp--;


            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {

            	restoreStackSize(stackSize);

        }
        return ;
    }
    // $ANTLR end "rule__Meuble__Group__2"


    // $ANTLR start "rule__Meuble__Group__2__Impl"
    // InternalMyDsl.g:193:1: rule__Meuble__Group__2__Impl : ( '{' ) ;
    public final void rule__Meuble__Group__2__Impl() throws RecognitionException {

        		int stackSize = keepStackSize();
        	
        try {
            // InternalMyDsl.g:197:1: ( ( '{' ) )
            // InternalMyDsl.g:198:1: ( '{' )
            {
            // InternalMyDsl.g:198:1: ( '{' )
            // InternalMyDsl.g:199:2: '{'
            {
             before(grammarAccess.getMeubleAccess().getLeftCurlyBracketKeyword_2()); 
            match(input,12,FOLLOW_2); 
             after(grammarAccess.getMeubleAccess().getLeftCurlyBracketKeyword_2()); 

            }


            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {

            	restoreStackSize(stackSize);

        }
        return ;
    }
    // $ANTLR end "rule__Meuble__Group__2__Impl"


    // $ANTLR start "rule__Meuble__Group__3"
    // InternalMyDsl.g:208:1: rule__Meuble__Group__3 : rule__Meuble__Group__3__Impl rule__Meuble__Group__4 ;
    public final void rule__Meuble__Group__3() throws RecognitionException {

        		int stackSize = keepStackSize();
        	
        try {
            // InternalMyDsl.g:212:1: ( rule__Meuble__Group__3__Impl rule__Meuble__Group__4 )
            // InternalMyDsl.g:213:2: rule__Meuble__Group__3__Impl rule__Meuble__Group__4
            {
            pushFollow(FOLLOW_6);
            rule__Meuble__Group__3__Impl();

            state._fsp--;

            pushFollow(FOLLOW_2);
            rule__Meuble__Group__4();

            state._fsp--;


            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {

            	restoreStackSize(stackSize);

        }
        return ;
    }
    // $ANTLR end "rule__Meuble__Group__3"


    // $ANTLR start "rule__Meuble__Group__3__Impl"
    // InternalMyDsl.g:220:1: rule__Meuble__Group__3__Impl : ( ( ( rule__Meuble__PiecesAssignment_3 ) ) ( ( rule__Meuble__PiecesAssignment_3 )* ) ) ;
    public final void rule__Meuble__Group__3__Impl() throws RecognitionException {

        		int stackSize = keepStackSize();
        	
        try {
            // InternalMyDsl.g:224:1: ( ( ( ( rule__Meuble__PiecesAssignment_3 ) ) ( ( rule__Meuble__PiecesAssignment_3 )* ) ) )
            // InternalMyDsl.g:225:1: ( ( ( rule__Meuble__PiecesAssignment_3 ) ) ( ( rule__Meuble__PiecesAssignment_3 )* ) )
            {
            // InternalMyDsl.g:225:1: ( ( ( rule__Meuble__PiecesAssignment_3 ) ) ( ( rule__Meuble__PiecesAssignment_3 )* ) )
            // InternalMyDsl.g:226:2: ( ( rule__Meuble__PiecesAssignment_3 ) ) ( ( rule__Meuble__PiecesAssignment_3 )* )
            {
            // InternalMyDsl.g:226:2: ( ( rule__Meuble__PiecesAssignment_3 ) )
            // InternalMyDsl.g:227:3: ( rule__Meuble__PiecesAssignment_3 )
            {
             before(grammarAccess.getMeubleAccess().getPiecesAssignment_3()); 
            // InternalMyDsl.g:228:3: ( rule__Meuble__PiecesAssignment_3 )
            // InternalMyDsl.g:228:4: rule__Meuble__PiecesAssignment_3
            {
            pushFollow(FOLLOW_7);
            rule__Meuble__PiecesAssignment_3();

            state._fsp--;


            }

             after(grammarAccess.getMeubleAccess().getPiecesAssignment_3()); 

            }

            // InternalMyDsl.g:231:2: ( ( rule__Meuble__PiecesAssignment_3 )* )
            // InternalMyDsl.g:232:3: ( rule__Meuble__PiecesAssignment_3 )*
            {
             before(grammarAccess.getMeubleAccess().getPiecesAssignment_3()); 
            // InternalMyDsl.g:233:3: ( rule__Meuble__PiecesAssignment_3 )*
            loop1:
            do {
                int alt1=2;
                int LA1_0 = input.LA(1);

                if ( (LA1_0==14) ) {
                    alt1=1;
                }


                switch (alt1) {
            	case 1 :
            	    // InternalMyDsl.g:233:4: rule__Meuble__PiecesAssignment_3
            	    {
            	    pushFollow(FOLLOW_7);
            	    rule__Meuble__PiecesAssignment_3();

            	    state._fsp--;


            	    }
            	    break;

            	default :
            	    break loop1;
                }
            } while (true);

             after(grammarAccess.getMeubleAccess().getPiecesAssignment_3()); 

            }


            }


            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {

            	restoreStackSize(stackSize);

        }
        return ;
    }
    // $ANTLR end "rule__Meuble__Group__3__Impl"


    // $ANTLR start "rule__Meuble__Group__4"
    // InternalMyDsl.g:242:1: rule__Meuble__Group__4 : rule__Meuble__Group__4__Impl ;
    public final void rule__Meuble__Group__4() throws RecognitionException {

        		int stackSize = keepStackSize();
        	
        try {
            // InternalMyDsl.g:246:1: ( rule__Meuble__Group__4__Impl )
            // InternalMyDsl.g:247:2: rule__Meuble__Group__4__Impl
            {
            pushFollow(FOLLOW_2);
            rule__Meuble__Group__4__Impl();

            state._fsp--;


            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {

            	restoreStackSize(stackSize);

        }
        return ;
    }
    // $ANTLR end "rule__Meuble__Group__4"


    // $ANTLR start "rule__Meuble__Group__4__Impl"
    // InternalMyDsl.g:253:1: rule__Meuble__Group__4__Impl : ( '}' ) ;
    public final void rule__Meuble__Group__4__Impl() throws RecognitionException {

        		int stackSize = keepStackSize();
        	
        try {
            // InternalMyDsl.g:257:1: ( ( '}' ) )
            // InternalMyDsl.g:258:1: ( '}' )
            {
            // InternalMyDsl.g:258:1: ( '}' )
            // InternalMyDsl.g:259:2: '}'
            {
             before(grammarAccess.getMeubleAccess().getRightCurlyBracketKeyword_4()); 
            match(input,13,FOLLOW_2); 
             after(grammarAccess.getMeubleAccess().getRightCurlyBracketKeyword_4()); 

            }


            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {

            	restoreStackSize(stackSize);

        }
        return ;
    }
    // $ANTLR end "rule__Meuble__Group__4__Impl"


    // $ANTLR start "rule__Piece__Group__0"
    // InternalMyDsl.g:269:1: rule__Piece__Group__0 : rule__Piece__Group__0__Impl rule__Piece__Group__1 ;
    public final void rule__Piece__Group__0() throws RecognitionException {

        		int stackSize = keepStackSize();
        	
        try {
            // InternalMyDsl.g:273:1: ( rule__Piece__Group__0__Impl rule__Piece__Group__1 )
            // InternalMyDsl.g:274:2: rule__Piece__Group__0__Impl rule__Piece__Group__1
            {
            pushFollow(FOLLOW_3);
            rule__Piece__Group__0__Impl();

            state._fsp--;

            pushFollow(FOLLOW_2);
            rule__Piece__Group__1();

            state._fsp--;


            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {

            	restoreStackSize(stackSize);

        }
        return ;
    }
    // $ANTLR end "rule__Piece__Group__0"


    // $ANTLR start "rule__Piece__Group__0__Impl"
    // InternalMyDsl.g:281:1: rule__Piece__Group__0__Impl : ( 'piece' ) ;
    public final void rule__Piece__Group__0__Impl() throws RecognitionException {

        		int stackSize = keepStackSize();
        	
        try {
            // InternalMyDsl.g:285:1: ( ( 'piece' ) )
            // InternalMyDsl.g:286:1: ( 'piece' )
            {
            // InternalMyDsl.g:286:1: ( 'piece' )
            // InternalMyDsl.g:287:2: 'piece'
            {
             before(grammarAccess.getPieceAccess().getPieceKeyword_0()); 
            match(input,14,FOLLOW_2); 
             after(grammarAccess.getPieceAccess().getPieceKeyword_0()); 

            }


            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {

            	restoreStackSize(stackSize);

        }
        return ;
    }
    // $ANTLR end "rule__Piece__Group__0__Impl"


    // $ANTLR start "rule__Piece__Group__1"
    // InternalMyDsl.g:296:1: rule__Piece__Group__1 : rule__Piece__Group__1__Impl rule__Piece__Group__2 ;
    public final void rule__Piece__Group__1() throws RecognitionException {

        		int stackSize = keepStackSize();
        	
        try {
            // InternalMyDsl.g:300:1: ( rule__Piece__Group__1__Impl rule__Piece__Group__2 )
            // InternalMyDsl.g:301:2: rule__Piece__Group__1__Impl rule__Piece__Group__2
            {
            pushFollow(FOLLOW_8);
            rule__Piece__Group__1__Impl();

            state._fsp--;

            pushFollow(FOLLOW_2);
            rule__Piece__Group__2();

            state._fsp--;


            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {

            	restoreStackSize(stackSize);

        }
        return ;
    }
    // $ANTLR end "rule__Piece__Group__1"


    // $ANTLR start "rule__Piece__Group__1__Impl"
    // InternalMyDsl.g:308:1: rule__Piece__Group__1__Impl : ( ( rule__Piece__NomAssignment_1 ) ) ;
    public final void rule__Piece__Group__1__Impl() throws RecognitionException {

        		int stackSize = keepStackSize();
        	
        try {
            // InternalMyDsl.g:312:1: ( ( ( rule__Piece__NomAssignment_1 ) ) )
            // InternalMyDsl.g:313:1: ( ( rule__Piece__NomAssignment_1 ) )
            {
            // InternalMyDsl.g:313:1: ( ( rule__Piece__NomAssignment_1 ) )
            // InternalMyDsl.g:314:2: ( rule__Piece__NomAssignment_1 )
            {
             before(grammarAccess.getPieceAccess().getNomAssignment_1()); 
            // InternalMyDsl.g:315:2: ( rule__Piece__NomAssignment_1 )
            // InternalMyDsl.g:315:3: rule__Piece__NomAssignment_1
            {
            pushFollow(FOLLOW_2);
            rule__Piece__NomAssignment_1();

            state._fsp--;


            }

             after(grammarAccess.getPieceAccess().getNomAssignment_1()); 

            }


            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {

            	restoreStackSize(stackSize);

        }
        return ;
    }
    // $ANTLR end "rule__Piece__Group__1__Impl"


    // $ANTLR start "rule__Piece__Group__2"
    // InternalMyDsl.g:323:1: rule__Piece__Group__2 : rule__Piece__Group__2__Impl rule__Piece__Group__3 ;
    public final void rule__Piece__Group__2() throws RecognitionException {

        		int stackSize = keepStackSize();
        	
        try {
            // InternalMyDsl.g:327:1: ( rule__Piece__Group__2__Impl rule__Piece__Group__3 )
            // InternalMyDsl.g:328:2: rule__Piece__Group__2__Impl rule__Piece__Group__3
            {
            pushFollow(FOLLOW_9);
            rule__Piece__Group__2__Impl();

            state._fsp--;

            pushFollow(FOLLOW_2);
            rule__Piece__Group__3();

            state._fsp--;


            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {

            	restoreStackSize(stackSize);

        }
        return ;
    }
    // $ANTLR end "rule__Piece__Group__2"


    // $ANTLR start "rule__Piece__Group__2__Impl"
    // InternalMyDsl.g:335:1: rule__Piece__Group__2__Impl : ( 'longueur' ) ;
    public final void rule__Piece__Group__2__Impl() throws RecognitionException {

        		int stackSize = keepStackSize();
        	
        try {
            // InternalMyDsl.g:339:1: ( ( 'longueur' ) )
            // InternalMyDsl.g:340:1: ( 'longueur' )
            {
            // InternalMyDsl.g:340:1: ( 'longueur' )
            // InternalMyDsl.g:341:2: 'longueur'
            {
             before(grammarAccess.getPieceAccess().getLongueurKeyword_2()); 
            match(input,15,FOLLOW_2); 
             after(grammarAccess.getPieceAccess().getLongueurKeyword_2()); 

            }


            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {

            	restoreStackSize(stackSize);

        }
        return ;
    }
    // $ANTLR end "rule__Piece__Group__2__Impl"


    // $ANTLR start "rule__Piece__Group__3"
    // InternalMyDsl.g:350:1: rule__Piece__Group__3 : rule__Piece__Group__3__Impl rule__Piece__Group__4 ;
    public final void rule__Piece__Group__3() throws RecognitionException {

        		int stackSize = keepStackSize();
        	
        try {
            // InternalMyDsl.g:354:1: ( rule__Piece__Group__3__Impl rule__Piece__Group__4 )
            // InternalMyDsl.g:355:2: rule__Piece__Group__3__Impl rule__Piece__Group__4
            {
            pushFollow(FOLLOW_10);
            rule__Piece__Group__3__Impl();

            state._fsp--;

            pushFollow(FOLLOW_2);
            rule__Piece__Group__4();

            state._fsp--;


            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {

            	restoreStackSize(stackSize);

        }
        return ;
    }
    // $ANTLR end "rule__Piece__Group__3"


    // $ANTLR start "rule__Piece__Group__3__Impl"
    // InternalMyDsl.g:362:1: rule__Piece__Group__3__Impl : ( ( rule__Piece__LongueurAssignment_3 ) ) ;
    public final void rule__Piece__Group__3__Impl() throws RecognitionException {

        		int stackSize = keepStackSize();
        	
        try {
            // InternalMyDsl.g:366:1: ( ( ( rule__Piece__LongueurAssignment_3 ) ) )
            // InternalMyDsl.g:367:1: ( ( rule__Piece__LongueurAssignment_3 ) )
            {
            // InternalMyDsl.g:367:1: ( ( rule__Piece__LongueurAssignment_3 ) )
            // InternalMyDsl.g:368:2: ( rule__Piece__LongueurAssignment_3 )
            {
             before(grammarAccess.getPieceAccess().getLongueurAssignment_3()); 
            // InternalMyDsl.g:369:2: ( rule__Piece__LongueurAssignment_3 )
            // InternalMyDsl.g:369:3: rule__Piece__LongueurAssignment_3
            {
            pushFollow(FOLLOW_2);
            rule__Piece__LongueurAssignment_3();

            state._fsp--;


            }

             after(grammarAccess.getPieceAccess().getLongueurAssignment_3()); 

            }


            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {

            	restoreStackSize(stackSize);

        }
        return ;
    }
    // $ANTLR end "rule__Piece__Group__3__Impl"


    // $ANTLR start "rule__Piece__Group__4"
    // InternalMyDsl.g:377:1: rule__Piece__Group__4 : rule__Piece__Group__4__Impl rule__Piece__Group__5 ;
    public final void rule__Piece__Group__4() throws RecognitionException {

        		int stackSize = keepStackSize();
        	
        try {
            // InternalMyDsl.g:381:1: ( rule__Piece__Group__4__Impl rule__Piece__Group__5 )
            // InternalMyDsl.g:382:2: rule__Piece__Group__4__Impl rule__Piece__Group__5
            {
            pushFollow(FOLLOW_9);
            rule__Piece__Group__4__Impl();

            state._fsp--;

            pushFollow(FOLLOW_2);
            rule__Piece__Group__5();

            state._fsp--;


            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {

            	restoreStackSize(stackSize);

        }
        return ;
    }
    // $ANTLR end "rule__Piece__Group__4"


    // $ANTLR start "rule__Piece__Group__4__Impl"
    // InternalMyDsl.g:389:1: rule__Piece__Group__4__Impl : ( 'largeur' ) ;
    public final void rule__Piece__Group__4__Impl() throws RecognitionException {

        		int stackSize = keepStackSize();
        	
        try {
            // InternalMyDsl.g:393:1: ( ( 'largeur' ) )
            // InternalMyDsl.g:394:1: ( 'largeur' )
            {
            // InternalMyDsl.g:394:1: ( 'largeur' )
            // InternalMyDsl.g:395:2: 'largeur'
            {
             before(grammarAccess.getPieceAccess().getLargeurKeyword_4()); 
            match(input,16,FOLLOW_2); 
             after(grammarAccess.getPieceAccess().getLargeurKeyword_4()); 

            }


            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {

            	restoreStackSize(stackSize);

        }
        return ;
    }
    // $ANTLR end "rule__Piece__Group__4__Impl"


    // $ANTLR start "rule__Piece__Group__5"
    // InternalMyDsl.g:404:1: rule__Piece__Group__5 : rule__Piece__Group__5__Impl rule__Piece__Group__6 ;
    public final void rule__Piece__Group__5() throws RecognitionException {

        		int stackSize = keepStackSize();
        	
        try {
            // InternalMyDsl.g:408:1: ( rule__Piece__Group__5__Impl rule__Piece__Group__6 )
            // InternalMyDsl.g:409:2: rule__Piece__Group__5__Impl rule__Piece__Group__6
            {
            pushFollow(FOLLOW_11);
            rule__Piece__Group__5__Impl();

            state._fsp--;

            pushFollow(FOLLOW_2);
            rule__Piece__Group__6();

            state._fsp--;


            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {

            	restoreStackSize(stackSize);

        }
        return ;
    }
    // $ANTLR end "rule__Piece__Group__5"


    // $ANTLR start "rule__Piece__Group__5__Impl"
    // InternalMyDsl.g:416:1: rule__Piece__Group__5__Impl : ( ( rule__Piece__LargeurAssignment_5 ) ) ;
    public final void rule__Piece__Group__5__Impl() throws RecognitionException {

        		int stackSize = keepStackSize();
        	
        try {
            // InternalMyDsl.g:420:1: ( ( ( rule__Piece__LargeurAssignment_5 ) ) )
            // InternalMyDsl.g:421:1: ( ( rule__Piece__LargeurAssignment_5 ) )
            {
            // InternalMyDsl.g:421:1: ( ( rule__Piece__LargeurAssignment_5 ) )
            // InternalMyDsl.g:422:2: ( rule__Piece__LargeurAssignment_5 )
            {
             before(grammarAccess.getPieceAccess().getLargeurAssignment_5()); 
            // InternalMyDsl.g:423:2: ( rule__Piece__LargeurAssignment_5 )
            // InternalMyDsl.g:423:3: rule__Piece__LargeurAssignment_5
            {
            pushFollow(FOLLOW_2);
            rule__Piece__LargeurAssignment_5();

            state._fsp--;


            }

             after(grammarAccess.getPieceAccess().getLargeurAssignment_5()); 

            }


            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {

            	restoreStackSize(stackSize);

        }
        return ;
    }
    // $ANTLR end "rule__Piece__Group__5__Impl"


    // $ANTLR start "rule__Piece__Group__6"
    // InternalMyDsl.g:431:1: rule__Piece__Group__6 : rule__Piece__Group__6__Impl rule__Piece__Group__7 ;
    public final void rule__Piece__Group__6() throws RecognitionException {

        		int stackSize = keepStackSize();
        	
        try {
            // InternalMyDsl.g:435:1: ( rule__Piece__Group__6__Impl rule__Piece__Group__7 )
            // InternalMyDsl.g:436:2: rule__Piece__Group__6__Impl rule__Piece__Group__7
            {
            pushFollow(FOLLOW_9);
            rule__Piece__Group__6__Impl();

            state._fsp--;

            pushFollow(FOLLOW_2);
            rule__Piece__Group__7();

            state._fsp--;


            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {

            	restoreStackSize(stackSize);

        }
        return ;
    }
    // $ANTLR end "rule__Piece__Group__6"


    // $ANTLR start "rule__Piece__Group__6__Impl"
    // InternalMyDsl.g:443:1: rule__Piece__Group__6__Impl : ( 'epaisseur' ) ;
    public final void rule__Piece__Group__6__Impl() throws RecognitionException {

        		int stackSize = keepStackSize();
        	
        try {
            // InternalMyDsl.g:447:1: ( ( 'epaisseur' ) )
            // InternalMyDsl.g:448:1: ( 'epaisseur' )
            {
            // InternalMyDsl.g:448:1: ( 'epaisseur' )
            // InternalMyDsl.g:449:2: 'epaisseur'
            {
             before(grammarAccess.getPieceAccess().getEpaisseurKeyword_6()); 
            match(input,17,FOLLOW_2); 
             after(grammarAccess.getPieceAccess().getEpaisseurKeyword_6()); 

            }


            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {

            	restoreStackSize(stackSize);

        }
        return ;
    }
    // $ANTLR end "rule__Piece__Group__6__Impl"


    // $ANTLR start "rule__Piece__Group__7"
    // InternalMyDsl.g:458:1: rule__Piece__Group__7 : rule__Piece__Group__7__Impl ;
    public final void rule__Piece__Group__7() throws RecognitionException {

        		int stackSize = keepStackSize();
        	
        try {
            // InternalMyDsl.g:462:1: ( rule__Piece__Group__7__Impl )
            // InternalMyDsl.g:463:2: rule__Piece__Group__7__Impl
            {
            pushFollow(FOLLOW_2);
            rule__Piece__Group__7__Impl();

            state._fsp--;


            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {

            	restoreStackSize(stackSize);

        }
        return ;
    }
    // $ANTLR end "rule__Piece__Group__7"


    // $ANTLR start "rule__Piece__Group__7__Impl"
    // InternalMyDsl.g:469:1: rule__Piece__Group__7__Impl : ( ( rule__Piece__EpaisseurAssignment_7 ) ) ;
    public final void rule__Piece__Group__7__Impl() throws RecognitionException {

        		int stackSize = keepStackSize();
        	
        try {
            // InternalMyDsl.g:473:1: ( ( ( rule__Piece__EpaisseurAssignment_7 ) ) )
            // InternalMyDsl.g:474:1: ( ( rule__Piece__EpaisseurAssignment_7 ) )
            {
            // InternalMyDsl.g:474:1: ( ( rule__Piece__EpaisseurAssignment_7 ) )
            // InternalMyDsl.g:475:2: ( rule__Piece__EpaisseurAssignment_7 )
            {
             before(grammarAccess.getPieceAccess().getEpaisseurAssignment_7()); 
            // InternalMyDsl.g:476:2: ( rule__Piece__EpaisseurAssignment_7 )
            // InternalMyDsl.g:476:3: rule__Piece__EpaisseurAssignment_7
            {
            pushFollow(FOLLOW_2);
            rule__Piece__EpaisseurAssignment_7();

            state._fsp--;


            }

             after(grammarAccess.getPieceAccess().getEpaisseurAssignment_7()); 

            }


            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {

            	restoreStackSize(stackSize);

        }
        return ;
    }
    // $ANTLR end "rule__Piece__Group__7__Impl"


    // $ANTLR start "rule__Dimension__Group__0"
    // InternalMyDsl.g:485:1: rule__Dimension__Group__0 : rule__Dimension__Group__0__Impl rule__Dimension__Group__1 ;
    public final void rule__Dimension__Group__0() throws RecognitionException {

        		int stackSize = keepStackSize();
        	
        try {
            // InternalMyDsl.g:489:1: ( rule__Dimension__Group__0__Impl rule__Dimension__Group__1 )
            // InternalMyDsl.g:490:2: rule__Dimension__Group__0__Impl rule__Dimension__Group__1
            {
            pushFollow(FOLLOW_9);
            rule__Dimension__Group__0__Impl();

            state._fsp--;

            pushFollow(FOLLOW_2);
            rule__Dimension__Group__1();

            state._fsp--;


            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {

            	restoreStackSize(stackSize);

        }
        return ;
    }
    // $ANTLR end "rule__Dimension__Group__0"


    // $ANTLR start "rule__Dimension__Group__0__Impl"
    // InternalMyDsl.g:497:1: rule__Dimension__Group__0__Impl : ( ( '-' )? ) ;
    public final void rule__Dimension__Group__0__Impl() throws RecognitionException {

        		int stackSize = keepStackSize();
        	
        try {
            // InternalMyDsl.g:501:1: ( ( ( '-' )? ) )
            // InternalMyDsl.g:502:1: ( ( '-' )? )
            {
            // InternalMyDsl.g:502:1: ( ( '-' )? )
            // InternalMyDsl.g:503:2: ( '-' )?
            {
             before(grammarAccess.getDimensionAccess().getHyphenMinusKeyword_0()); 
            // InternalMyDsl.g:504:2: ( '-' )?
            int alt2=2;
            int LA2_0 = input.LA(1);

            if ( (LA2_0==18) ) {
                alt2=1;
            }
            switch (alt2) {
                case 1 :
                    // InternalMyDsl.g:504:3: '-'
                    {
                    match(input,18,FOLLOW_2); 

                    }
                    break;

            }

             after(grammarAccess.getDimensionAccess().getHyphenMinusKeyword_0()); 

            }


            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {

            	restoreStackSize(stackSize);

        }
        return ;
    }
    // $ANTLR end "rule__Dimension__Group__0__Impl"


    // $ANTLR start "rule__Dimension__Group__1"
    // InternalMyDsl.g:512:1: rule__Dimension__Group__1 : rule__Dimension__Group__1__Impl rule__Dimension__Group__2 ;
    public final void rule__Dimension__Group__1() throws RecognitionException {

        		int stackSize = keepStackSize();
        	
        try {
            // InternalMyDsl.g:516:1: ( rule__Dimension__Group__1__Impl rule__Dimension__Group__2 )
            // InternalMyDsl.g:517:2: rule__Dimension__Group__1__Impl rule__Dimension__Group__2
            {
            pushFollow(FOLLOW_12);
            rule__Dimension__Group__1__Impl();

            state._fsp--;

            pushFollow(FOLLOW_2);
            rule__Dimension__Group__2();

            state._fsp--;


            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {

            	restoreStackSize(stackSize);

        }
        return ;
    }
    // $ANTLR end "rule__Dimension__Group__1"


    // $ANTLR start "rule__Dimension__Group__1__Impl"
    // InternalMyDsl.g:524:1: rule__Dimension__Group__1__Impl : ( RULE_INT ) ;
    public final void rule__Dimension__Group__1__Impl() throws RecognitionException {

        		int stackSize = keepStackSize();
        	
        try {
            // InternalMyDsl.g:528:1: ( ( RULE_INT ) )
            // InternalMyDsl.g:529:1: ( RULE_INT )
            {
            // InternalMyDsl.g:529:1: ( RULE_INT )
            // InternalMyDsl.g:530:2: RULE_INT
            {
             before(grammarAccess.getDimensionAccess().getINTTerminalRuleCall_1()); 
            match(input,RULE_INT,FOLLOW_2); 
             after(grammarAccess.getDimensionAccess().getINTTerminalRuleCall_1()); 

            }


            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {

            	restoreStackSize(stackSize);

        }
        return ;
    }
    // $ANTLR end "rule__Dimension__Group__1__Impl"


    // $ANTLR start "rule__Dimension__Group__2"
    // InternalMyDsl.g:539:1: rule__Dimension__Group__2 : rule__Dimension__Group__2__Impl ;
    public final void rule__Dimension__Group__2() throws RecognitionException {

        		int stackSize = keepStackSize();
        	
        try {
            // InternalMyDsl.g:543:1: ( rule__Dimension__Group__2__Impl )
            // InternalMyDsl.g:544:2: rule__Dimension__Group__2__Impl
            {
            pushFollow(FOLLOW_2);
            rule__Dimension__Group__2__Impl();

            state._fsp--;


            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {

            	restoreStackSize(stackSize);

        }
        return ;
    }
    // $ANTLR end "rule__Dimension__Group__2"


    // $ANTLR start "rule__Dimension__Group__2__Impl"
    // InternalMyDsl.g:550:1: rule__Dimension__Group__2__Impl : ( ( rule__Dimension__Group_2__0 )? ) ;
    public final void rule__Dimension__Group__2__Impl() throws RecognitionException {

        		int stackSize = keepStackSize();
        	
        try {
            // InternalMyDsl.g:554:1: ( ( ( rule__Dimension__Group_2__0 )? ) )
            // InternalMyDsl.g:555:1: ( ( rule__Dimension__Group_2__0 )? )
            {
            // InternalMyDsl.g:555:1: ( ( rule__Dimension__Group_2__0 )? )
            // InternalMyDsl.g:556:2: ( rule__Dimension__Group_2__0 )?
            {
             before(grammarAccess.getDimensionAccess().getGroup_2()); 
            // InternalMyDsl.g:557:2: ( rule__Dimension__Group_2__0 )?
            int alt3=2;
            int LA3_0 = input.LA(1);

            if ( (LA3_0==19) ) {
                alt3=1;
            }
            switch (alt3) {
                case 1 :
                    // InternalMyDsl.g:557:3: rule__Dimension__Group_2__0
                    {
                    pushFollow(FOLLOW_2);
                    rule__Dimension__Group_2__0();

                    state._fsp--;


                    }
                    break;

            }

             after(grammarAccess.getDimensionAccess().getGroup_2()); 

            }


            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {

            	restoreStackSize(stackSize);

        }
        return ;
    }
    // $ANTLR end "rule__Dimension__Group__2__Impl"


    // $ANTLR start "rule__Dimension__Group_2__0"
    // InternalMyDsl.g:566:1: rule__Dimension__Group_2__0 : rule__Dimension__Group_2__0__Impl rule__Dimension__Group_2__1 ;
    public final void rule__Dimension__Group_2__0() throws RecognitionException {

        		int stackSize = keepStackSize();
        	
        try {
            // InternalMyDsl.g:570:1: ( rule__Dimension__Group_2__0__Impl rule__Dimension__Group_2__1 )
            // InternalMyDsl.g:571:2: rule__Dimension__Group_2__0__Impl rule__Dimension__Group_2__1
            {
            pushFollow(FOLLOW_13);
            rule__Dimension__Group_2__0__Impl();

            state._fsp--;

            pushFollow(FOLLOW_2);
            rule__Dimension__Group_2__1();

            state._fsp--;


            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {

            	restoreStackSize(stackSize);

        }
        return ;
    }
    // $ANTLR end "rule__Dimension__Group_2__0"


    // $ANTLR start "rule__Dimension__Group_2__0__Impl"
    // InternalMyDsl.g:578:1: rule__Dimension__Group_2__0__Impl : ( '.' ) ;
    public final void rule__Dimension__Group_2__0__Impl() throws RecognitionException {

        		int stackSize = keepStackSize();
        	
        try {
            // InternalMyDsl.g:582:1: ( ( '.' ) )
            // InternalMyDsl.g:583:1: ( '.' )
            {
            // InternalMyDsl.g:583:1: ( '.' )
            // InternalMyDsl.g:584:2: '.'
            {
             before(grammarAccess.getDimensionAccess().getFullStopKeyword_2_0()); 
            match(input,19,FOLLOW_2); 
             after(grammarAccess.getDimensionAccess().getFullStopKeyword_2_0()); 

            }


            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {

            	restoreStackSize(stackSize);

        }
        return ;
    }
    // $ANTLR end "rule__Dimension__Group_2__0__Impl"


    // $ANTLR start "rule__Dimension__Group_2__1"
    // InternalMyDsl.g:593:1: rule__Dimension__Group_2__1 : rule__Dimension__Group_2__1__Impl ;
    public final void rule__Dimension__Group_2__1() throws RecognitionException {

        		int stackSize = keepStackSize();
        	
        try {
            // InternalMyDsl.g:597:1: ( rule__Dimension__Group_2__1__Impl )
            // InternalMyDsl.g:598:2: rule__Dimension__Group_2__1__Impl
            {
            pushFollow(FOLLOW_2);
            rule__Dimension__Group_2__1__Impl();

            state._fsp--;


            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {

            	restoreStackSize(stackSize);

        }
        return ;
    }
    // $ANTLR end "rule__Dimension__Group_2__1"


    // $ANTLR start "rule__Dimension__Group_2__1__Impl"
    // InternalMyDsl.g:604:1: rule__Dimension__Group_2__1__Impl : ( RULE_INT ) ;
    public final void rule__Dimension__Group_2__1__Impl() throws RecognitionException {

        		int stackSize = keepStackSize();
        	
        try {
            // InternalMyDsl.g:608:1: ( ( RULE_INT ) )
            // InternalMyDsl.g:609:1: ( RULE_INT )
            {
            // InternalMyDsl.g:609:1: ( RULE_INT )
            // InternalMyDsl.g:610:2: RULE_INT
            {
             before(grammarAccess.getDimensionAccess().getINTTerminalRuleCall_2_1()); 
            match(input,RULE_INT,FOLLOW_2); 
             after(grammarAccess.getDimensionAccess().getINTTerminalRuleCall_2_1()); 

            }


            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {

            	restoreStackSize(stackSize);

        }
        return ;
    }
    // $ANTLR end "rule__Dimension__Group_2__1__Impl"


    // $ANTLR start "rule__Meuble__NomAssignment_1"
    // InternalMyDsl.g:620:1: rule__Meuble__NomAssignment_1 : ( RULE_STRING ) ;
    public final void rule__Meuble__NomAssignment_1() throws RecognitionException {

        		int stackSize = keepStackSize();
        	
        try {
            // InternalMyDsl.g:624:1: ( ( RULE_STRING ) )
            // InternalMyDsl.g:625:2: ( RULE_STRING )
            {
            // InternalMyDsl.g:625:2: ( RULE_STRING )
            // InternalMyDsl.g:626:3: RULE_STRING
            {
             before(grammarAccess.getMeubleAccess().getNomSTRINGTerminalRuleCall_1_0()); 
            match(input,RULE_STRING,FOLLOW_2); 
             after(grammarAccess.getMeubleAccess().getNomSTRINGTerminalRuleCall_1_0()); 

            }


            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {

            	restoreStackSize(stackSize);

        }
        return ;
    }
    // $ANTLR end "rule__Meuble__NomAssignment_1"


    // $ANTLR start "rule__Meuble__PiecesAssignment_3"
    // InternalMyDsl.g:635:1: rule__Meuble__PiecesAssignment_3 : ( rulePiece ) ;
    public final void rule__Meuble__PiecesAssignment_3() throws RecognitionException {

        		int stackSize = keepStackSize();
        	
        try {
            // InternalMyDsl.g:639:1: ( ( rulePiece ) )
            // InternalMyDsl.g:640:2: ( rulePiece )
            {
            // InternalMyDsl.g:640:2: ( rulePiece )
            // InternalMyDsl.g:641:3: rulePiece
            {
             before(grammarAccess.getMeubleAccess().getPiecesPieceParserRuleCall_3_0()); 
            pushFollow(FOLLOW_2);
            rulePiece();

            state._fsp--;

             after(grammarAccess.getMeubleAccess().getPiecesPieceParserRuleCall_3_0()); 

            }


            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {

            	restoreStackSize(stackSize);

        }
        return ;
    }
    // $ANTLR end "rule__Meuble__PiecesAssignment_3"


    // $ANTLR start "rule__Piece__NomAssignment_1"
    // InternalMyDsl.g:650:1: rule__Piece__NomAssignment_1 : ( RULE_STRING ) ;
    public final void rule__Piece__NomAssignment_1() throws RecognitionException {

        		int stackSize = keepStackSize();
        	
        try {
            // InternalMyDsl.g:654:1: ( ( RULE_STRING ) )
            // InternalMyDsl.g:655:2: ( RULE_STRING )
            {
            // InternalMyDsl.g:655:2: ( RULE_STRING )
            // InternalMyDsl.g:656:3: RULE_STRING
            {
             before(grammarAccess.getPieceAccess().getNomSTRINGTerminalRuleCall_1_0()); 
            match(input,RULE_STRING,FOLLOW_2); 
             after(grammarAccess.getPieceAccess().getNomSTRINGTerminalRuleCall_1_0()); 

            }


            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {

            	restoreStackSize(stackSize);

        }
        return ;
    }
    // $ANTLR end "rule__Piece__NomAssignment_1"


    // $ANTLR start "rule__Piece__LongueurAssignment_3"
    // InternalMyDsl.g:665:1: rule__Piece__LongueurAssignment_3 : ( ruleDimension ) ;
    public final void rule__Piece__LongueurAssignment_3() throws RecognitionException {

        		int stackSize = keepStackSize();
        	
        try {
            // InternalMyDsl.g:669:1: ( ( ruleDimension ) )
            // InternalMyDsl.g:670:2: ( ruleDimension )
            {
            // InternalMyDsl.g:670:2: ( ruleDimension )
            // InternalMyDsl.g:671:3: ruleDimension
            {
             before(grammarAccess.getPieceAccess().getLongueurDimensionParserRuleCall_3_0()); 
            pushFollow(FOLLOW_2);
            ruleDimension();

            state._fsp--;

             after(grammarAccess.getPieceAccess().getLongueurDimensionParserRuleCall_3_0()); 

            }


            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {

            	restoreStackSize(stackSize);

        }
        return ;
    }
    // $ANTLR end "rule__Piece__LongueurAssignment_3"


    // $ANTLR start "rule__Piece__LargeurAssignment_5"
    // InternalMyDsl.g:680:1: rule__Piece__LargeurAssignment_5 : ( ruleDimension ) ;
    public final void rule__Piece__LargeurAssignment_5() throws RecognitionException {

        		int stackSize = keepStackSize();
        	
        try {
            // InternalMyDsl.g:684:1: ( ( ruleDimension ) )
            // InternalMyDsl.g:685:2: ( ruleDimension )
            {
            // InternalMyDsl.g:685:2: ( ruleDimension )
            // InternalMyDsl.g:686:3: ruleDimension
            {
             before(grammarAccess.getPieceAccess().getLargeurDimensionParserRuleCall_5_0()); 
            pushFollow(FOLLOW_2);
            ruleDimension();

            state._fsp--;

             after(grammarAccess.getPieceAccess().getLargeurDimensionParserRuleCall_5_0()); 

            }


            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {

            	restoreStackSize(stackSize);

        }
        return ;
    }
    // $ANTLR end "rule__Piece__LargeurAssignment_5"


    // $ANTLR start "rule__Piece__EpaisseurAssignment_7"
    // InternalMyDsl.g:695:1: rule__Piece__EpaisseurAssignment_7 : ( ruleDimension ) ;
    public final void rule__Piece__EpaisseurAssignment_7() throws RecognitionException {

        		int stackSize = keepStackSize();
        	
        try {
            // InternalMyDsl.g:699:1: ( ( ruleDimension ) )
            // InternalMyDsl.g:700:2: ( ruleDimension )
            {
            // InternalMyDsl.g:700:2: ( ruleDimension )
            // InternalMyDsl.g:701:3: ruleDimension
            {
             before(grammarAccess.getPieceAccess().getEpaisseurDimensionParserRuleCall_7_0()); 
            pushFollow(FOLLOW_2);
            ruleDimension();

            state._fsp--;

             after(grammarAccess.getPieceAccess().getEpaisseurDimensionParserRuleCall_7_0()); 

            }


            }

        }
        catch (RecognitionException re) {
            reportError(re);
            recover(input,re);
        }
        finally {

            	restoreStackSize(stackSize);

        }
        return ;
    }
    // $ANTLR end "rule__Piece__EpaisseurAssignment_7"

    // Delegated rules


 

    public static final BitSet FOLLOW_1 = new BitSet(new long[]{0x0000000000000000L});
    public static final BitSet FOLLOW_2 = new BitSet(new long[]{0x0000000000000002L});
    public static final BitSet FOLLOW_3 = new BitSet(new long[]{0x0000000000000020L});
    public static final BitSet FOLLOW_4 = new BitSet(new long[]{0x0000000000001000L});
    public static final BitSet FOLLOW_5 = new BitSet(new long[]{0x0000000000004000L});
    public static final BitSet FOLLOW_6 = new BitSet(new long[]{0x0000000000002000L});
    public static final BitSet FOLLOW_7 = new BitSet(new long[]{0x0000000000004002L});
    public static final BitSet FOLLOW_8 = new BitSet(new long[]{0x0000000000008000L});
    public static final BitSet FOLLOW_9 = new BitSet(new long[]{0x0000000000040010L});
    public static final BitSet FOLLOW_10 = new BitSet(new long[]{0x0000000000010000L});
    public static final BitSet FOLLOW_11 = new BitSet(new long[]{0x0000000000020000L});
    public static final BitSet FOLLOW_12 = new BitSet(new long[]{0x0000000000080000L});
    public static final BitSet FOLLOW_13 = new BitSet(new long[]{0x0000000000000010L});

}