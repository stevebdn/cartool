param($Dir)
Add-Type -ReferencedAssemblies PresentationCore,WindowsBase,System.Xaml -TypeDefinition @'
using System;using System.IO;using System.Windows.Media;using System.Windows.Media.Imaging;using System.Collections.Generic;
public static class G{
 static void Save(BitmapEncoder e,BitmapSource s,string f){e.Frames.Add(BitmapFrame.Create(s));using(var o=File.Create(f))e.Save(o);}
 static void Pair(BitmapSource s,string n,TiffCompressOption c,string d){Save(new TiffBitmapEncoder{Compression=c},s,d+n+".tif");Save(new PngBitmapEncoder(),new FormatConvertedBitmap(s,PixelFormats.Bgra32,null,0),d+n+".png");}
 static BitmapSource Src(int w,int h){var p=new byte[w*h*4];var r=new Random(5);for(int y=0;y<h;y++)for(int x=0;x<w;x++){int i=(y*w+x)*4;bool l=(x%37<3)||(y%29<2);p[i]=(byte)(l?20:x*255/w);p[i+1]=(byte)(l?40:y*255/h);p[i+2]=(byte)(l?60:200+(y>h/2?r.Next(55):0));p[i+3]=(byte)(x<w/4?90:255);}return BitmapSource.Create(w,h,96,96,PixelFormats.Bgra32,null,p,w*4);}
 public static void Run(string d){var s=Src(333,217);Func<PixelFormat,BitmapSource> F=f=>new FormatConvertedBitmap(s,f,null,0);
  foreach(var c in new[]{TiffCompressOption.None,TiffCompressOption.Lzw,TiffCompressOption.Zip,TiffCompressOption.Rle})try{if(c!=TiffCompressOption.Rle)Pair(F(PixelFormats.Bgr24),"rvb-"+c,c,d);}catch(Exception e){Console.WriteLine("rvb "+c+" "+e.Message);}
  Pair(F(PixelFormats.Bgra32),"alpha-Lzw",TiffCompressOption.Lzw,d);Pair(F(PixelFormats.Gray8),"gris8-Zip",TiffCompressOption.Zip,d);Pair(F(PixelFormats.Gray16),"gris16-Lzw",TiffCompressOption.Lzw,d);Pair(F(PixelFormats.Rgb48),"rvb48-Zip",TiffCompressOption.Zip,d);
  Pair(F(PixelFormats.Gray4),"gris4-None",TiffCompressOption.None,d);Pair(F(PixelFormats.Cmyk32),"cmjn-Lzw",TiffCompressOption.Lzw,d);
  Pair(new FormatConvertedBitmap(s,PixelFormats.Indexed8,new BitmapPalette(s,200),0),"palette8-Lzw",TiffCompressOption.Lzw,d);Pair(new FormatConvertedBitmap(s,PixelFormats.Indexed4,new BitmapPalette(s,16),0),"palette4-None",TiffCompressOption.None,d);
  // toutes les longueurs de traits, noires et blanches
  int W=6003,H=1200,st=(W+7)/8;var b=new byte[st*H];var q=new Random(7);for(int i=0;i<b.Length;i++)b[i]=255;
  Action<int,int,int> bl=(y,x0,n)=>{for(int x=x0;x<Math.Min(W,x0+n);x++)b[y*st+(x>>3)]&=(byte)~(128>>(x&7));};
  for(int y=0;y<H;y++){if(y<560){int n=y<130?y/2:(y%2==0?(y-128)*13%2700:y-128);if(y%4<2)bl(y,n,W);else bl(y,300,n);if(y%2==1)bl(y,3100,y%64);}
   else if(y<900){int x=0;while(x<W){int a=q.Next(q.Next(2)==0?6:90),k=q.Next(q.Next(2)==0?6:90);bl(y,x+a,k);x+=a+k+1;}}
   else{bl(y,1000+y,40);bl(y,3000-y/2,5+y%3);bl(y,4000+(int)(200*Math.Sin(y/40.0)),12);}}
  var g=BitmapSource.Create(W,H,96,96,PixelFormats.BlackWhite,null,b,st);foreach(var c in new[]{TiffCompressOption.Ccitt4,TiffCompressOption.Rle,TiffCompressOption.Lzw})try{Pair(g,"nb-"+c,c,d);}catch(Exception e){Console.WriteLine("nb "+c+" "+e.Message);}
  Save(new TiffBitmapEncoder{Compression=TiffCompressOption.Ccitt3},g,d+"refus-groupe3.tif");
  // grands scans : 11800 x 8500 = 100 Mpx
  int BW=11800,BH=8500;var big=new byte[BW*BH*3];for(int y=0;y<BH;y++)for(int x=0;x<BW;x++){int i=(y*BW+x)*3;bool l=x%500<6||y%500<6;big[i]=(byte)(l?30:190);big[i+1]=(byte)(l?30:215);big[i+2]=(byte)(l?(x<BW/2?200:30):(235-(x*7+y*3)%5));}
  var bs=BitmapSource.Create(BW,BH,96,96,PixelFormats.Bgr24,null,big,BW*3);Save(new TiffBitmapEncoder{Compression=TiffCompressOption.Lzw},bs,d+"grand-Lzw.tif");Save(new TiffBitmapEncoder{Compression=TiffCompressOption.Ccitt4},new FormatConvertedBitmap(bs,PixelFormats.BlackWhite,null,0),d+"grand-Ccitt4.tif");
 }}
'@
New-Item -ItemType Directory -Force "$Dir\tif"|Out-Null
[G]::Run("$Dir\tif\")
