import streamlit as st

#ini halaman uutuama
st.title('Aplikasi perhitungan luas bangun datar')
st.header('ini buatan anak SI')
menu = st.sidebar.selectbox('menu',['Luas Jajar Genjang', 'Luas Persegi Panjang', 'Luas Trapesium'])

if menu == 'Luas Jajar Genjang':
    st.write('Ini Halaman untuk menghitung Luas Jajar Genjang')
    st.markdown(':yellow[Menghitung Luas Jajar Genjang]:balloon::balloon:')
    st.image('https://uptdsmpn3bangkalan.sch.id/wp-content/uploads/2024/01/jajar-genjang.webp',caption='gambar jajar genjang', )
    alas = st.number_input('Silahkan Masukkan Alas',min_value=0)
    tinggi = st.number_input('Silahkan Masukkan Tinggi',min_value=0)
    if st.button('hitung'):
        luas = alas*tinggi
        st.write(f'Luas Jajar Genjang adalah {luas}')
    
elif menu == 'Luas Persegi Panjang':
    st.write('Ini Halaman untuk menghitung Luas Persegi Panjang')
    st.markdown(':yellow[Menghitung Luas Persegi Panjang]:balloon::balloon:')
    st.image('https://www.superprof.co.id/blog/wp-content/uploads/2022/07/persegi-panjang-memiliki-sisi-dan-sudut.png',caption='gambar jajar genjang', )
    alas = st.number_input('Silahkan Masukkan Alas',min_value=0)
    tinggi = st.number_input('Silahkan Masukkan Tinggi',min_value=0)
    if st.button('hitung'):
        luas = alas*tinggi
        st.write(f'Luas Jajar Genjang adalah {luas}')
    
    
elif menu == 'Luas Trapesium':
    st.write('Ini Halaman untuk menghitung Luas Trapesium')
    st.markdown(':yellow[Menghitung Luas Persegi Panjang]:balloon::balloon:')
    st.image('data:igitmage/webp;base64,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',caption='gambar jajar genjang', )
    alas = st.number_input('Silahkan Masukkan Alas',min_value=0)
    tinggi = st.number_input('Silahkan Masukkan Tinggi',min_value=0)
    if st.button('hitung'):
        luas = alas*tinggi
        st.write(f'Luas Jajar Genjang adalah {luas}')